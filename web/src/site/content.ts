/** Words and numbers used in more than one place: the page, the order and the search-engine data. */

export const SITE_URL = "https://carmitra.wesafeqr.com/"
export const PRICE = 249
export const GST = 0.18
export const SHIPPING = 30
export const MAX_QTY = 10
export const SUPPORT = "support@wesafeqr.com"
export const WHATSAPP = "https://wa.me/919975594653"

/** What an order costs, in rupees. Shipping is per order, whatever the number of stickers. */
export function orderTotal(qty: number) {
  const stickers = qty * PRICE
  const gst = Math.round(stickers * GST * 100) / 100
  return { stickers, gst, shipping: SHIPPING, total: Math.round((stickers + gst + SHIPPING) * 100) / 100 }
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export const NAV = [
  ["#try", "Try a scan"],
  ["#uses", "When it helps"],
  ["#sticker", "The sticker"],
  ["#privacy", "Privacy"],
  ["#faq", "Questions"],
] as const

export const QUESTIONS = [
  ["Does the person scanning need an app?", "No. Any phone camera that reads QR codes opens your car's page in the browser. They don't sign up for anything."],
  ["Can people see my mobile number?", "No. They send you a message from the page and you reply in a private chat. Neither of you sees the other's number."],
  ["What happens in an emergency?", "Someone taps \"It's an emergency\" and confirms it. Your family gets a WhatsApp alert, with the location if the person helping allows it on their phone. They also see your name, your blood group and a button to call your family."],
  ["Who can see my medical details?", "Your blood group shows in an emergency. Everything else stays locked behind a 4-digit code that is sent to your family with the alert."],
  ["What counts as one alert?", "One WhatsApp message. 15 are included with each sticker. When they run out, messages from people who contact you stop until you top up, with ₹20, ₹50, ₹80 or ₹100. Emergency alerts to your family keep working."],
  ["How long does it last?", "₹249 covers 18 months of service from the day you set it up. After that, renewal costs ₹149 + GST. You keep the same sticker."],
  ["Is it only for cars?", "Yes. The sticker is made for the inside of a car windscreen."],
  ["Will it block my view or affect my FASTag?", "It goes in the lower corner on the passenger side, out of the driver's view. Leave a gap between it and your FASTag."],
  ["What if I sell the car or change the windscreen?", "Remove the car from your account and the old sticker stops working. A new windscreen needs a new sticker."],
  ["Is this a GPS tracker?", "No. It has no battery and doesn't follow your car. You only get a location when someone scans the sticker and shares it."],
] as const
