import { MiniMark } from "./icons"
import { SAMPLE_QR } from "./sampleQr"

/** The printed sticker, 80 × 40 mm, drawn to scale. The ID is a sample. */
export function Sticker() {
  return (
    <div className="stk" role="img" aria-label="Carmitra sticker: scan to contact the owner, or in an emergency">
      <div className="bd">
        <div className="in2">
          <div className="q">
            <svg viewBox="0 0 25 25" aria-hidden="true">
              <path stroke="#111" d={SAMPLE_QR} />
            </svg>
          </div>
          <div className="tx2">
            <div className="st">
              <small>SCAN TO</small>
              <span>CONTACT</span>
              <span>OWNER</span>
            </div>
            <div className="em">
              <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <path d="M8.5 2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7h6.5z" />
              </svg>
              <span>EMERGENCY</span>
            </div>
            <div className="sc">
              <MiniMark />
              <span>ID 482 916 &nbsp; Carmitra by WeSafeQR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
