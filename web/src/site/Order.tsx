import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react"

import { Icon } from "./icons"
import { MAX_QTY, orderTotal, rupees, WHATSAPP } from "./content"
import { track } from "./track"

type Field = { name: string; label: string; ok: RegExp; problem: string; input?: InputHTMLAttributes<HTMLInputElement> }

const field = (name: string, label: string, ok: RegExp, problem: string, input?: Field["input"]): Field => ({ name, label, ok, problem, input })
const NAME = field("name", "Full name", /\S{2}/, "Enter your name", { autoComplete: "name" })
const MOBILE = field("mobile", "Mobile number (WhatsApp)", /^[6-9]\d{9}$/, "Enter a 10-digit mobile number", { autoComplete: "tel-national", inputMode: "numeric", placeholder: "10 digits" })
const EMAIL = field("email", "Email", /^\S+@\S+\.\S+$/, "Enter a valid email", { autoComplete: "email", type: "email" })
const ADDRESS = field("address", "Flat, building and street", /\S.{4}/, "Enter your address", { autoComplete: "street-address" })
const CITY = field("city", "City", /\S{2}/, "Enter your city", { autoComplete: "address-level2" })
const STATE = field("state", "State", /\S{2}/, "Enter your state", { autoComplete: "address-level1" })
const PIN = field("pin", "PIN code", /^[1-9]\d{5}$/, "Enter a 6-digit PIN code", { autoComplete: "postal-code", inputMode: "numeric", maxLength: 6 })
const FIELDS = [NAME, MOBILE, EMAIL, ADDRESS, CITY, STATE, PIN]

const INCLUDED = [
  "One windscreen sticker, 80 × 40 mm",
  "18 months of service, then ₹149 + GST to renew",
  "15 WhatsApp alerts included. Top-ups from ₹20",
  "Private chat with anyone who contacts you",
  "Emergency alerts to your family, even after the 15 run out",
  "Free replacement if it arrives damaged",
  "Delivery in 7–15 working days",
]

/** Takes a pasted number such as +91 98765 43210 or 098765 43210. */
function tidy(name: string, typed: string) {
  if (name !== "mobile") return typed
  const digits = typed.replace(/\D/g, "")
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2)
  return digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits.slice(0, 12)
}

/**
 * The price and the order form. There is no online payment yet: the order opens in WhatsApp as a message
 * for the buyer to send, and the team replies with a payment link. Nothing typed here is stored or sent
 * anywhere else.
 */
export function Order() {
  const [qty, setQty] = useState(1)
  const [values, setValues] = useState<Record<string, string>>({})
  const [wrong, setWrong] = useState<Record<string, string>>({})
  const [sentTo, setSentTo] = useState("")
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const sum = orderTotal(qty)

  useEffect(() => {
    if (sentTo) done.current?.focus()
  }, [sentTo])

  const problemWith = (f: Field, value = "") => (f.ok.test(value.trim()) ? "" : f.problem)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const problems = Object.fromEntries(FIELDS.map((f) => [f.name, problemWith(f, values[f.name])]))
    setWrong(problems)
    const first = FIELDS.find((f) => problems[f.name])
    if (first) {
      form.current?.querySelector<HTMLInputElement>(`[name=${first.name}]`)?.focus()
      return
    }
    const v = (f: Field) => (values[f.name] ?? "").trim()
    const message = [
      `Hi, I'd like to order ${qty} Carmitra ${qty === 1 ? "sticker" : "stickers"}.`,
      `Total: ${rupees(sum.total)} (with GST and shipping)`,
      "",
      `Name: ${v(NAME)}`,
      `Mobile: ${v(MOBILE)}`,
      `Email: ${v(EMAIL)}`,
      `Address: ${v(ADDRESS)}, ${v(CITY)}, ${v(STATE)} ${v(PIN)}`,
    ].join("\n")
    const link = `${WHATSAPP}?text=${encodeURIComponent(message)}`
    track("buy_now_click", "Send order on WhatsApp")
    window.open(link, "_blank", "noopener")
    setSentTo(link)
  }

  const input = (f: Field) => (
    <label>
      {f.label}
      <input
        {...f.input}
        name={f.name}
        value={values[f.name] ?? ""}
        aria-invalid={Boolean(wrong[f.name])}
        aria-describedby={wrong[f.name] ? `wrong-${f.name}` : undefined}
        onChange={(event) => {
          const value = tidy(f.name, event.target.value)
          setValues((all) => ({ ...all, [f.name]: value }))
          if (wrong[f.name]) setWrong((all) => ({ ...all, [f.name]: problemWith(f, value) }))
        }}
      />
      {wrong[f.name] && <em id={`wrong-${f.name}`}>{wrong[f.name]}</em>}
    </label>
  )

  return (
    <section id="order">
      <div className="wrap og">
        <div>
          <h2>Order your Carmitra sticker</h2>
          <p className="price">
            ₹249 <small>+ GST + ₹30 shipping</small>
          </p>
          <ul className="inc">
            {INCLUDED.map((text) => (
              <li key={text}>
                <Icon name="check" size={20} />
                {text}
              </li>
            ))}
          </ul>
        </div>
        {sentTo ? (
          <div className="done" ref={done} tabIndex={-1}>
            <h3>Send the message in WhatsApp to place your order</h3>
            <p>Your order is ready there as a message. We'll confirm it and reply with a payment link. You haven't paid anything yet.</p>
            <p>
              WhatsApp didn't open?{" "}
              <a href={sentTo} target="_blank" rel="noopener noreferrer">
                Open it here
              </a>
            </p>
            <button type="button" className="btn pri" onClick={() => setSentTo("")}>
              Back to the form
            </button>
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate>
            <div className="qty">
              Number of stickers
              <div>
                <button type="button" aria-label="One less" disabled={qty <= 1} onClick={() => setQty(qty - 1)}>
                  −
                </button>
                <output>{qty}</output>
                <button type="button" aria-label="One more" disabled={qty >= MAX_QTY} onClick={() => setQty(qty + 1)}>
                  +
                </button>
              </div>
            </div>
            <div className="r2">
              {input(NAME)}
              {input(MOBILE)}
            </div>
            {input(EMAIL)}
            {input(ADDRESS)}
            <div className="r2">
              {input(CITY)}
              {input(STATE)}
            </div>
            {input(PIN)}
            <dl>
              <dt>
                {qty} {qty === 1 ? "sticker" : "stickers"} × ₹249
              </dt>
              <dd>{rupees(sum.stickers)}</dd>
              <dt>GST (18%)</dt>
              <dd>{rupees(sum.gst)}</dd>
              <dt>Shipping</dt>
              <dd>{rupees(sum.shipping)}</dd>
              <dt className="t">Total to pay</dt>
              <dd className="t">{rupees(sum.total)}</dd>
            </dl>
            <button type="submit" className="btn pri">
              Send order on WhatsApp
            </button>
            <p className="quiet">We'll confirm your order and send a payment link on WhatsApp. You don't pay on this page.</p>
            <p className="quiet">
              By ordering you accept our <a href="https://wesafeqr.com/terms/">Terms</a>, <a href="https://wesafeqr.com/privacy/">Privacy Policy</a> and{" "}
              <a href="https://wesafeqr.com/refund-shipping/">Refund and Shipping Policy</a>.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
