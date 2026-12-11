import notes from "../data/notes.json";
export function GET({ site }) {
  const paths = [
    "",
    "notes/",
    "writing/",
    "writing/the-bug-in-getting-married-today/",
    "writing/if-i-believe-in-you-this-much/",
    "writing/digital-college-texts/",
    "writing/the-penultimate-day/",
    "writing/starry-hours/",
    "writing/less-mutual/",
    ...notes.map((n) => `notes/${n.slug}/`),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
