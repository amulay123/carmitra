/**
 * Google Analytics events, with the same names as the other WeSafeQR sites:
 *   buy_now_click    the order form was completed, and WhatsApp opened with the order
 *   buy_jump_click   any other Order button, which only leads to the form
 *   whatsapp_chat    the WhatsApp chat links
 * Never send a name, number, address or car number.
 */
export function track(event: "buy_now_click" | "buy_jump_click" | "whatsapp_chat", text: string) {
  const { gtag } = window as { gtag?: (...args: unknown[]) => void }
  gtag?.("event", event, { link_text: text, page_path: "/" })
}
