import { type Express } from "express";
import { createServer as createViteServer, createLogger } from "vite";
import { type Server } from "http";
import viteConfig from "../vite.config";
import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";
import { extractPropertySlug, getPropertyMetaBySlug, injectMetaTags } from "./seoMiddleware";
import { getRequestPathname, getRouteMetadata } from "../shared/metadata";

const viteLogger = createLogger();

export async function setupVite(server: Server, app: Express) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server, path: "/vite-hmr" },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      },
    },
    server: serverOptions,
    appType: "custom",
  });

  // Exclude API routes from Vite middleware
  app.use((req, res, next) => {
    if (req.path.startsWith("/api/")) {
      return next(); // Skip Vite for API routes
    }
    vite.middlewares(req, res, next);
  });

  app.use("*", async (req, res, next) => {
    // Skip catch-all for API routes
    if (req.path.startsWith("/api/")) {
      return next();
    }
    
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html",
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`,
      );
      const pathname = getRequestPathname(req);
      const slug = extractPropertySlug(pathname);
      let metadata = getRouteMetadata(pathname);

      if (slug) {
        const protocol = req.headers["x-forwarded-proto"] || req.protocol || "https";
        const host = req.headers["x-forwarded-host"] || req.headers.host || "";
        const propertyMetadata = await getPropertyMetaBySlug(slug, `${protocol}://${host}`);
        if (propertyMetadata) {
          metadata = propertyMetadata;
        }
      }

      template = injectMetaTags(template, metadata);
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}
