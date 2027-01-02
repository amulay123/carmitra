import "@fontsource-variable/inter"
import "@fontsource-variable/overpass"
import "./site.css"

import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import { HomePage } from "./HomePage"

const root = document.getElementById("root")!
const page = (
  <StrictMode>
    <HomePage />
  </StrictMode>
)

// The published page already holds its HTML (scripts/prerender.mjs); in development it is empty.
if (root.firstElementChild) hydrateRoot(root, page)
else createRoot(root).render(page)
