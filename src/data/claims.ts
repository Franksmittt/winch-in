// Marketing claims in one place so they can be confirmed or switched off without touching components.

export const claims = {
  // The live product pages say "Airbag & ADR Compatible". Switch to "ADR69 Airbag Certified" only once
  // Winch-In confirms the exact certificate.
  adrLabel: "Airbag and ADR compatible",
  arbComparison: {
    mcc: { label: "MCC Post Type, 2026 Hilux Travo", price: 25995 },
    arb: { label: "ARB Summit MKII, 2026 Hilux Travo", price: 69995 },
    source: "Public retailer listings, Nov 2026",
  },
  warranty: {
    runva: "5 year electrical and lifetime mechanical on Runva winches",
    other: "12 month manufacturer warranty on MCC hardware",
  },
} as const;
