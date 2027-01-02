import { useEffect, useRef, useState, type ReactNode } from "react"

import { Icon, Mark } from "./icons"

const REASONS = ["Blocking my car", "Lights are on", "Window or door open", "About to be towed", "Bumped or damaged", "Something else"]

type Screen = "home" | "hurt" | "emergency" | "reasons" | "sent"

const ambulance = (
  <div className="box">
    Need an ambulance? <b>Call 108 or 112</b>
  </div>
)

/** A scan to try: the phone on one side, and what the owner or the family receives on the other. Nothing is sent. */
export function Demo() {
  const [screen, setScreen] = useState<Screen>("home")
  const [reason, setReason] = useState(0)
  const phone = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  const go = (next: Screen) => {
    moved.current = true
    setScreen(next)
  }

  // A new screen starts at its top, with its heading read out.
  useEffect(() => {
    if (!moved.current || !phone.current) return
    phone.current.scrollTop = 0
    phone.current.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true })
  }, [screen])

  const top = (small: string, title: string) => (
    <div className="top">
      <small>{small}</small>
      <h3 tabIndex={-1}>{title}</h3>
    </div>
  )
  const again = (
    <button type="button" className="bk" onClick={() => go("home")}>
      Start again
    </button>
  )

  const screens: Record<Screen, ReactNode> = {
    home: (
      <>
        <div className="top brand">
          <Mark />
          <div>
            <small>Carmitra · MH •• 1234</small>
            <h3 tabIndex={-1}>How can we help?</h3>
          </div>
        </div>
        <div className="in">
          <button type="button" className="op r" onClick={() => go("hurt")}>
            <Icon name="cross" />
            <span>
              It's an emergency<small>Alert the family</small>
            </span>
          </button>
          <button type="button" className="op" onClick={() => go("reasons")}>
            <Icon name="chat" />
            <span>
              Contact the owner<small>Parking, lights, damage and more</small>
            </span>
          </button>
          <p className="quiet">The owner's number is never shown.</p>
        </div>
      </>
    ),
    hurt: (
      <>
        {top("Emergency", "Is someone hurt?")}
        <div className="in">
          <p>We'll message the family straight away with this location.</p>
          <button type="button" className="op r" onClick={() => go("emergency")}>
            Yes, alert the family
          </button>
          <button type="button" className="op" onClick={() => go("home")}>
            No, go back
          </button>
          {ambulance}
        </div>
      </>
    ),
    emergency: (
      <>
        {top("Sample person", "Rohan S.")}
        <div className="in">
          <div className="box ok">
            <b>Family alerted</b> with your location
          </div>
          {ambulance}
          <div className="box">
            Blood group <b>B+</b>
          </div>
          <div className="box">
            <b>Call the family</b>
            <br />
            Neha (wife)
            <br />
            Suresh (father)
          </div>
          <div className="box">Medical details are locked. Ask the family for the 4-digit code.</div>
          {again}
        </div>
      </>
    ),
    reasons: (
      <>
        {top("Contact the owner", "What's happening?")}
        <div className="in">
          {REASONS.map((text, i) => (
            <button key={text} type="button" className={i === reason ? "op on" : "op"} aria-pressed={i === reason} onClick={() => setReason(i)}>
              {text}
            </button>
          ))}
          <button type="button" className="btn pri" onClick={() => go("sent")}>
            Message the owner
          </button>
        </div>
      </>
    ),
    sent: (
      <>
        {top("Contact the owner", "Message sent")}
        <div className="in">
          <div className="box ok">The owner has been told on WhatsApp.</div>
          <div className="box">
            <b>You</b>
            <br />
            {REASONS[reason]}
          </div>
          <div className="box">
            <b>Owner</b>
            <br />
            Thanks for telling me. Coming now.
          </div>
          <p className="quiet">Private chat. Neither of you sees the other's number.</p>
          {again}
        </div>
      </>
    ),
  }

  const family = screen === "hurt" || screen === "emergency"
  return (
    <div className="tg">
      <div className="ph">
        <div className="sc1" ref={phone}>
          {screens[screen]}
        </div>
      </div>
      <div>
        <h3>{family ? "On the family's phone" : "On the owner's phone"}</h3>
        <div className="wam" aria-live="polite">
          {screen === "emergency" ? (
            <div>
              <b>Emergency: Rohan needs help</b>
              {"Someone at his car MH 12 AB 1234 has reported an emergency.\nLocation: Baner Road, Pune\nMedical code: 4827\nShare the code only with the person helping."}
            </div>
          ) : screen === "sent" ? (
            <div>
              <b>Someone is at your car MH 12 AB 1234</b>
              {`${REASONS[reason]}\nTap to reply in a private chat.`}
            </div>
          ) : (
            <div>Nothing yet. Make a choice on the phone.</div>
          )}
        </div>
        <p className="fine">This is a sample with made-up people. No one is messaged.</p>
      </div>
    </div>
  )
}
