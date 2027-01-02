import { expect, test } from "vitest"

import { orderTotal } from "./content"

test("an order adds 18% GST to the stickers, and shipping once", () => {
  expect(orderTotal(1)).toEqual({ stickers: 249, gst: 44.82, shipping: 30, total: 323.82 })
  expect(orderTotal(2).total).toBe(617.64)
})
