import { fileURLToPath } from "node:url"

import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Connect, type Plugin } from "vite"

const file = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/** What public/_redirects does on Netlify: every page but the home page is shell.html. */
const shell: Connect.NextHandleFunction = (req, _res, next) => {
  const path = (req.url ?? "/").split("?")[0]
  if (path !== "/" && !path.startsWith("/@") && !/\.\w+$/.test(path) && req.headers.accept?.includes("text/html")) req.url = "/shell.html"
  next()
}
const pages: Plugin = {
  name: "carmitra-pages",
  configureServer: (server) => void server.middlewares.use(shell),
  configurePreviewServer: (server) => void server.middlewares.use(shell),
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pages],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    // Firebase is one large library shared by every page, so it gets its own cached file.
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      input: { home: file("./index.html"), shell: file("./shell.html") },
      output: { codeSplitting: { groups: [{ name: "firebase", test: /node_modules[\\/]@?firebase/ }] } },
    },
  },
})
