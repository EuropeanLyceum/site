import { getSitePages } from "@/components/Header/nav";

const key = (k) => k;

export default function sitemap() {
  return ["", ...getSitePages(key, key).map((p) => p.href)].map((path) => ({
    url: `https://european-lyceum.pp.ua${path}/`,
  }));
}
