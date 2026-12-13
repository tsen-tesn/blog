export const practiceCategories = [
  { label: "迴圈", slug: "loops" },
  { label: "vector", slug: "vector" },
  { label: "APCS", slug: "apcs" },
];

const entryFiles = Object.entries(
  import.meta.glob(
    [
      "./practice/loops/*.js",
      "./practice/vector/*.js",
      "./practice/apcs/*.js",
    ],
    { eager: true, import: "default" },
  ),
).sort(([first], [second]) => first.localeCompare(second));

export const practiceEntries = practiceCategories.flatMap(({ label, slug }) =>
  entryFiles
    .filter(([path]) => path.startsWith(`./practice/${slug}/`))
    .map(([path, entry]) => ({ ...entry, id: path, category: label })),
);
