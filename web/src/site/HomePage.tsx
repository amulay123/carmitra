import { useRef } from "react"

import { NAV, QUESTIONS, SUPPORT, WHATSAPP } from "./content"
import { Demo } from "./Demo"
import { Icon, Logo, type IconName } from "./icons"
import { Order } from "./Order"
import { Sticker } from "./Sticker"
import { track } from "./track"

const USES: [IconName, string, string][] = [
  ["car", "Blocking someone", "They ask you to move instead of honking or hunting for you."],
  ["bulb", "Lights left on", "A heads-up before the battery runs flat."],
  ["window", "Window or door open", "Someone tells you before the rain, or a thief, gets in."],
  ["truck", "About to be towed", "A bystander can warn you while you still have time."],
  ["bump", "Bumped while parked", "Whoever saw it can tell you what happened."],
  ["cross", "Accident on the road", "Your family is alerted, even if you're unconscious."],
]

const STEPS = [
  ["Order it here", "We deliver the sticker to your door, anywhere in India."],
  ["Stick it inside the windscreen", "Clean the glass, peel and press. Lower corner, passenger side."],
  ["Scan it and add your details", "Sign in, enter your car number and choose who to alert in an emergency. That's the 30 seconds."],
]

const PRODUCTS = [
  ["https://wesafeqr.com/", "WeSafe QR"],
  ["https://smriti.wesafeqr.com/", "SmritiQR"],
  ["https://petsafe.wesafeqr.com/", "PetSafe"],
  ["https://ebike.wesafeqr.com/", "BikePass"],
  ["https://tagback.wesafeqr.com/", "TagBack"],
  ["https://headgear.wesafeqr.com/", "Headgear"],
  ["https://smartid.wesafeqr.com/", "SmartID"],
]

const navLinks = NAV.map(([href, text]) => (
  <a key={href} href={href}>
    {text}
  </a>
))

type PhotoProps = { name: string; width: number; height: number; small: number; sizes: string; className: string; alt: string }

/** A WebP photo from public/img, at the size the screen needs. */
function Photo({ name, width, height, small, sizes, className, alt }: PhotoProps) {
  return (
    <img
      className={className}
      src={`/img/${name}-${width}.webp`}
      srcSet={`/img/${name}-${small}.webp ${small}w, /img/${name}-${width}.webp ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      alt={alt}
    />
  )
}

function Header() {
  const menu = useRef<HTMLDetailsElement>(null)
  return (
    <header id="top">
      <div className="wrap bar">
        <Logo />
        <nav className="desk" aria-label="Main">
          {navLinks}
        </nav>
        <div className="right">
          <a className="btn yb" href="#order" onClick={() => track("buy_jump_click", "Order for ₹249")}>
            Order for ₹249
          </a>
          <details className="mob" ref={menu}>
            <summary aria-label="Menu">
              <Icon name="menu" size={22} />
            </summary>
            <nav
              aria-label="Mobile"
              onClick={() => {
                if (menu.current) menu.current.open = false
              }}
            >
              {navLinks}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hg">
            <div className="hc">
              <p className="k">QR sticker for your car. Made in India.</p>
              <h1>One scan reaches you, or your family.</h1>
              <p className="lead">Parked in someone's way? They can message you without seeing your number. Unconscious after an accident? Anyone nearby can alert your family.</p>
              <div className="acts">
                <a className="btn pri" href="#order" onClick={() => track("buy_jump_click", "Order your sticker")}>
                  Order your sticker
                </a>
                <a className="btn gho" href="#try">
                  Try a sample scan
                </a>
              </div>
              <p className="fine">₹249 + GST + ₹30 shipping. Covers 18 months, with 15 WhatsApp alerts.</p>
            </div>
            <div className="pic">
              {/* index.html preloads this one: keep the two the same. */}
              <img
                className="hp"
                src="/img/windscreen-sticker-1500.webp"
                srcSet="/img/windscreen-sticker-750.webp 750w, /img/windscreen-sticker-1500.webp 1500w"
                sizes="(max-width: 960px) 100vw, 50vw"
                width="1500"
                height="1200"
                fetchPriority="high"
                alt="Carmitra QR sticker with a yellow and black border, inside the windscreen of a dark blue car"
              />
              <div className="note">
                <b>Someone is at your car</b>"Your car is blocking mine. Could you move it?"
              </div>
            </div>
          </div>
          <div className="road" />
        </section>

        <section id="what">
          <div className="wrap">
            <h2>One sticker, two jobs</h2>
            <p className="lead">Whoever scans it picks what they need. Each choice goes to the right person.</p>
            <div className="two">
              <div className="card">
                <div>
                  <Photo name="scan-parked-car" width={1300} height={812} small={640} sizes="(max-width: 760px) 92vw, 540px" className="ci" alt="Woman scanning the Carmitra sticker on a parked car with her phone" />
                  <div className="tx">
                    <span className="tag">
                      <Icon name="chat" size={20} />
                      Contact the owner
                    </span>
                    <h3>A message to you, not your number</h3>
                    <p>They choose a reason, such as "blocking my car" or "lights are on". You get it on WhatsApp and reply in a private chat.</p>
                  </div>
                </div>
              </div>
              <div className="card e">
                <div>
                  <Photo name="emergency-scan" width={1250} height={781} small={640} sizes="(max-width: 760px) 92vw, 540px" className="ci" alt="Passer-by scanning the Carmitra sticker on a crashed car while the driver is unconscious inside" />
                  <div className="tx">
                    <span className="tag">
                      <Icon name="cross" size={20} />
                      It's an emergency
                    </span>
                    <h3>When you can't speak for yourself</h3>
                    <p>
                      If you're unconscious after an accident, anyone nearby can scan the sticker. Your family gets a WhatsApp alert with the location, and the person helping sees your blood group and can call
                      them.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="try">
          <div className="wrap">
            <h2>Try it: you've just scanned a car</h2>
            <p className="lead">Tap a choice on the phone and see what arrives on the other side.</p>
            <Demo />
          </div>
        </section>

        <section id="uses">
          <div className="wrap ug">
            <div>
              <h2>For the small problems, and the serious one</h2>
              <ul className="ul">
                {USES.map(([icon, title, text]) => (
                  <li key={title}>
                    <div className={icon === "cross" ? "dia e" : "dia"}>
                      <Icon name={icon} size={28} />
                    </div>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Photo name="owner-message" width={1024} height={1536} small={640} sizes="(max-width: 1100px) 92vw, 340px" className="ph4" alt="Car owner reading a message on his phone, car keys in hand" />
          </div>
        </section>

        <section id="sticker">
          <div className="wrap">
            <h2>Made for the inside of your windscreen</h2>
            <p className="lead">The printed side sticks to the glass and faces out, so rain, dust and car washes don't reach it.</p>
            <div className="sg">
              <div className="dim">
                <Sticker />
                <span>40 mm</span>
                <span>80 mm</span>
              </div>
              <div className="spec">
                <div>
                  <h3>Easy to scan from outside</h3>
                  <p>Hold any phone camera close to the glass, about 25 cm away.</p>
                </div>
                <div>
                  <h3>Small and out of your way</h3>
                  <p>Fits the lower corner on the passenger side, clear of the driver's view and your FASTag.</p>
                </div>
                <div>
                  <h3>Your details can change</h3>
                  <p>Update your contacts any time. The sticker stays the same.</p>
                </div>
              </div>
              <Photo name="fix-sticker" width={1024} height={1280} small={640} sizes="(max-width: 1000px) 92vw, 330px" className="ph5" alt="Hand pressing the sticker onto the inside of the windscreen, lower passenger-side corner" />
            </div>
          </div>
        </section>

        <section id="how">
          <div className="wrap">
            <h2>Set up in 30 seconds</h2>
            <ol className="st3">
              {STEPS.map(([title, text], i) => (
                <li key={title}>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <div className="ms" aria-hidden="true">
                    {i + 1}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="road" />
        </section>

        <section id="privacy">
          <div className="wrap pv">
            <div>
              <h2>Strangers can reach you. They can't look you up.</h2>
              <p className="lead">The sticker shows only what someone needs at that moment.</p>
            </div>
            <div>
              <h3>What a scan shows</h3>
              <ul>
                <li>Two choices: contact the owner, or emergency</li>
                <li>In an emergency: your name and blood group</li>
                <li>In an emergency: a button to call your family</li>
              </ul>
            </div>
            <div>
              <h3>What stays hidden</h3>
              <ul>
                <li>Your mobile number</li>
                <li>Your address and full car number</li>
                <li>Medical details, until your family shares the code</li>
              </ul>
            </div>
          </div>
        </section>

        <Order />

        <section id="faq">
          <div className="wrap fq">
            <h2>Questions</h2>
            <div>
              {QUESTIONS.map(([question, answer], i) => (
                <details key={question} open={i === 0}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="fg">
            <div>
              <Logo />
              <p className="about">A windscreen QR sticker that lets people reach you, and alerts your family in an emergency.</p>
            </div>
            <nav aria-label="Carmitra">
              <h3>Carmitra</h3>
              {navLinks}
              <a href="#order">Order</a>
            </nav>
            <nav aria-label="WeSafeQR products">
              <h3>WeSafeQR</h3>
              {PRODUCTS.map(([href, text]) => (
                <a key={href} href={href}>
                  {text}
                </a>
              ))}
            </nav>
            <nav aria-label="Help">
              <h3>Help</h3>
              <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>
              <a href={WHATSAPP} onClick={() => track("whatsapp_chat", "WhatsApp (India only)")}>
                WhatsApp (India only)
              </a>
              <a href="https://wesafeqr.com/privacy/">Privacy Policy</a>
              <a href="https://wesafeqr.com/terms/">Terms of Service</a>
              <a href="https://wesafeqr.com/refund-shipping/">Refund and Shipping</a>
            </nav>
          </div>
          <p className="leg">
            Carmitra is a WeSafeQR product from Dreamworks Alliance Pvt Ltd, 304, Archana Terrace, NIBM, Pune 411048, India.
            <br />© 2027 Dreamworks Alliance Pvt Ltd.
          </p>
        </div>
      </footer>
      <a className="wa" href={WHATSAPP} aria-label="Chat with us on WhatsApp (India only)" onClick={() => track("whatsapp_chat", "WhatsApp button")}>
        <Icon name="whatsapp" size={28} />
      </a>
    </>
  )
}
