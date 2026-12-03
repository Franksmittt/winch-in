// Garage vehicle matrix. `match` maps each model onto the vehicle names detected in the product catalogue.
// Series carry a year window so /shop can narrow results; `nameMatch` / `nameExclude` separate chassis
// generations that share a model name (for example the 2026 Hilux Travo vs the 2016 to 2025 GD-6).

export type Series = {
  id: string;
  label: string;
  from: number;
  to: number | null; // null = current
  nameMatch?: RegExp;
  nameExclude?: RegExp;
};

export type Model = {
  id: string;
  label: string;
  match: RegExp;
  series: Series[];
};

export type Make = { id: string; label: string; models: Model[] };

const travo = /travo|2026/i;

export const makes: Make[] = [
  {
    id: "toyota",
    label: "Toyota",
    models: [
      {
        id: "hilux",
        label: "Hilux",
        match: /^Toyota Hilux$/,
        series: [
          { id: "d4d-2005-2015", label: "Hilux D4D (2005 to 2015)", from: 2005, to: 2015, nameExclude: travo },
          { id: "gd6-2016-2025", label: "Hilux GD-6, Legend, Rocco (2016 to 2025)", from: 2016, to: 2025, nameExclude: travo },
          { id: "travo-2026", label: "Hilux Travo 9th Gen (2026+)", from: 2026, to: null, nameMatch: travo },
        ],
      },
      {
        id: "land-cruiser-79",
        label: "Land Cruiser 70/76/79",
        match: /^Toyota Land Cruiser 70\/76\/79 Series$/,
        series: [
          { id: "lc79-2007-2023", label: "Land Cruiser 70/76/79 (2007 to 2023)", from: 2007, to: 2023 },
          { id: "lc79-my24", label: "Land Cruiser 79 MY24 Facelift (2024+)", from: 2024, to: null },
        ],
      },
      {
        id: "land-cruiser-200",
        label: "Land Cruiser 200",
        match: /^Toyota Land Cruiser 200 Series$/,
        series: [
          { id: "lc200-2008-2015", label: "Land Cruiser 200 (2008 to 2015)", from: 2008, to: 2015 },
          { id: "lc200-2016", label: "Land Cruiser 200 (2016+)", from: 2016, to: null },
        ],
      },
      {
        id: "land-cruiser-300",
        label: "Land Cruiser 300",
        match: /^Toyota Land Cruiser 300 Series$/,
        series: [{ id: "lc300-2022", label: "Land Cruiser 300 (2022+)", from: 2022, to: null }],
      },
      {
        id: "prado",
        label: "Land Cruiser Prado",
        match: /^Toyota Land Cruiser Prado/,
        series: [
          { id: "prado-120", label: "Prado 120 (2003 to 2009)", from: 2003, to: 2009, nameMatch: /120/ },
          { id: "prado-150", label: "Prado 150 (2010 to 2023)", from: 2010, to: 2023, nameMatch: /150/ },
          { id: "prado-250", label: "Prado 250 (2024+)", from: 2024, to: null, nameMatch: /250/ },
        ],
      },
      {
        id: "fortuner",
        label: "Fortuner",
        match: /^Toyota Fortuner$/,
        series: [
          { id: "fortuner-d4d", label: "Fortuner D4D (2005 to 2015)", from: 2005, to: 2015 },
          { id: "fortuner-gd6", label: "Fortuner GD-6 (2016+)", from: 2016, to: null },
        ],
      },
      {
        id: "fj-cruiser",
        label: "FJ Cruiser",
        match: /^Toyota FJ Cruiser$/,
        series: [{ id: "fj", label: "FJ Cruiser", from: 2006, to: null }],
      },
    ],
  },
  {
    id: "ford",
    label: "Ford",
    models: [
      {
        id: "ranger",
        label: "Ranger and Raptor",
        match: /^Ford Ranger$/,
        series: [
          { id: "ranger-t6", label: "Ranger T6 (2012 to 2015)", from: 2012, to: 2015 },
          { id: "ranger-t7", label: "Ranger T7 (2016 to 2022)", from: 2016, to: 2022 },
          { id: "ranger-t9", label: "Ranger Next-Gen T9 and Raptor (2023+)", from: 2023, to: null },
        ],
      },
      {
        id: "everest",
        label: "Everest",
        match: /^Ford Everest$/,
        series: [{ id: "everest", label: "Everest (2016+)", from: 2016, to: null }],
      },
    ],
  },
  {
    id: "isuzu",
    label: "Isuzu",
    models: [
      {
        id: "d-max",
        label: "D-Max",
        match: /^Isuzu D-Max$/,
        series: [
          { id: "dmax-gen6", label: "D-Max Gen 6 RT85 (2013 to 2021)", from: 2013, to: 2021 },
          { id: "dmax-gen7", label: "D-Max Gen 7 (2022+)", from: 2022, to: null },
        ],
      },
      {
        id: "mu-x",
        label: "MU-X",
        match: /^Isuzu MU-X$/,
        series: [{ id: "mux", label: "MU-X (2017+)", from: 2017, to: null }],
      },
    ],
  },
  {
    id: "gwm",
    label: "GWM",
    models: [
      { id: "p-series", label: "P-Series", match: /^GWM P-Series$/, series: [{ id: "p-series", label: "P-Series (2020+)", from: 2020, to: null }] },
      { id: "tank-300", label: "Tank 300", match: /^GWM Tank 300$/, series: [{ id: "tank-300", label: "Tank 300 (2024+)", from: 2024, to: null }] },
    ],
  },
  {
    id: "jac",
    label: "JAC",
    models: [{ id: "t9", label: "T9", match: /^JAC T9$/, series: [{ id: "t9", label: "T9 (2024+)", from: 2024, to: null }] }],
  },
  {
    id: "volkswagen",
    label: "Volkswagen",
    models: [
      {
        id: "amarok",
        label: "Amarok",
        match: /^Volkswagen Amarok$/,
        series: [
          { id: "amarok-gen1", label: "Amarok Gen 1 (2010 to 2022)", from: 2010, to: 2022 },
          { id: "amarok-gen2", label: "Amarok Gen 2 (2023+)", from: 2023, to: null },
        ],
      },
    ],
  },
  {
    id: "suzuki",
    label: "Suzuki",
    models: [
      {
        id: "jimny",
        label: "Jimny",
        match: /^Suzuki Jimny$/,
        series: [
          { id: "jimny-gen3", label: "Jimny Gen 3 (2005 to 2018)", from: 2005, to: 2018 },
          { id: "jimny-gen4", label: "Jimny Gen 4, 3 and 5 door (2019+)", from: 2019, to: null },
        ],
      },
    ],
  },
  {
    id: "nissan",
    label: "Nissan",
    models: [
      {
        id: "navara",
        label: "Navara",
        match: /^Nissan Navara$/,
        series: [
          { id: "navara-d40", label: "Navara D40 (2005 to 2016)", from: 2005, to: 2016 },
          { id: "navara-d23", label: "Navara D23 (2017+)", from: 2017, to: null },
        ],
      },
      { id: "np200", label: "NP200", match: /^Nissan NP200$/, series: [{ id: "np200", label: "NP200 (2010+)", from: 2010, to: null }] },
    ],
  },
  {
    id: "mitsubishi",
    label: "Mitsubishi",
    models: [
      {
        id: "triton",
        label: "Triton",
        match: /^Mitsubishi Triton$/,
        series: [
          { id: "triton-2010", label: "Triton ML/MN (2010 to 2018)", from: 2010, to: 2018 },
          { id: "triton-2019", label: "Triton (2019 to 2024)", from: 2019, to: 2024 },
          { id: "triton-mv", label: "Triton MV (2025+)", from: 2025, to: null },
        ],
      },
    ],
  },
  {
    id: "mazda",
    label: "Mazda",
    models: [
      {
        id: "bt-50",
        label: "BT-50",
        match: /^Mazda BT-50$/,
        series: [
          { id: "bt50-2012", label: "BT-50 (2012 to 2020)", from: 2012, to: 2020 },
          { id: "bt50-2021", label: "BT-50 (2021+)", from: 2021, to: null },
        ],
      },
    ],
  },
];

export type GarageVehicle = {
  make: string;
  model: string;
  series: string;
  label: string;
};

export function findSeries(make: string, model: string, series: string) {
  const m = makes.find((x) => x.id === make);
  const mo = m?.models.find((x) => x.id === model);
  const s = mo?.series.find((x) => x.id === series);
  return m && mo && s ? { make: m, model: mo, series: s } : null;
}

export function toGarageVehicle(make: string, model: string, series: string): GarageVehicle | null {
  const hit = findSeries(make, model, series);
  if (!hit) return null;
  return {
    make: hit.make.id,
    model: hit.model.id,
    series: hit.series.id,
    label: `${hit.make.label} ${hit.series.label}`,
  };
}
