import type { Property } from "@shared/schema";

export function marketplaceProfit(property: Pick<Property, "totalProjectProfit" | "bpoValue" | "purchasePrice" | "rehabBudget">) {
  if (property.totalProjectProfit != null) return { label: "Proj. Profit", value: property.totalProjectProfit, gross: false };
  const inputs = [property.bpoValue, property.purchasePrice, property.rehabBudget];
  return {
    label: "Est. Gross Profit",
    value: inputs.every(value => typeof value === "number" && Number.isFinite(value)) && property.bpoValue > 0
      ? property.bpoValue - property.purchasePrice - property.rehabBudget : null,
    gross: true,
  };
}
