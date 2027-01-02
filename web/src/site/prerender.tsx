import { StrictMode } from "react"
import { renderToString } from "react-dom/server"

import { orderTotal, QUESTIONS, SITE_URL } from "./content"
import { HomePage } from "./HomePage"

/** The home page as HTML, so that search engines and link previews read it without running any script. */
export const html = () =>
  renderToString(
    <StrictMode>
      <HomePage />
    </StrictMode>,
  )

const { stickers, gst, shipping } = orderTotal(1)
const organization = { "@type": "Organization", name: "WeSafeQR", legalName: "Dreamworks Alliance Pvt Ltd", url: "https://wesafeqr.com/", sameAs: ["https://in.linkedin.com/company/wesafe-qr", "https://www.facebook.com/WeSafeQRSafety/"] }

/** What the page is about, for search engines (schema.org). It says only what the page itself says. */
export const structuredData = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}#site`, name: "Carmitra", url: SITE_URL, inLanguage: "en-IN", publisher: organization },
    {
      "@type": "Product",
      name: "Carmitra car QR sticker",
      description: "A QR sticker for the inside of a car windscreen. Anyone can scan it to message the owner without seeing their number, or to alert the owner's family in an emergency.",
      image: [`${SITE_URL}img/windscreen-sticker-1500.webp`, `${SITE_URL}img/scan-parked-car-1300.webp`],
      brand: { "@type": "Brand", name: "Carmitra" },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}#order`,
        priceCurrency: "INR",
        price: (stickers + gst).toFixed(2),
        availability: "https://schema.org/InStock",
        seller: organization,
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: { "@type": "MonetaryAmount", value: shipping, currency: "INR" },
          shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: QUESTIONS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
})
