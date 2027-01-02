// The last step of the build: writes the home page's HTML and its search-engine data into dist/index.html.
import { readFileSync, rmSync, writeFileSync } from "node:fs"

const built = new URL("./node_modules/.prerender/", import.meta.url)
const { html, structuredData } = await import(new URL("prerender.js", built).href)

const file = new URL("./dist/index.html", import.meta.url)
let page = readFileSync(file, "utf8")
const fill = (mark, text) => {
  if (!page.includes(mark)) throw new Error(`index.html has no ${mark}`)
  page = page.replace(mark, () => text)
}
fill("<!--page-->", html())
fill("<!--structured-data-->", `<script type="application/ld+json">${JSON.stringify(structuredData()).replaceAll("<", "\\u003c")}</script>`)
writeFileSync(file, page)
rmSync(built, { recursive: true })
console.log("Home page prerendered.")
