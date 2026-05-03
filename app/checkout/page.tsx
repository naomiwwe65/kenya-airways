"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { SiteChrome } from "@/components/SiteChrome";
import { cartRows, setCart } from "@/lib/cart";
import { fmtMoney } from "@/lib/products";
import { useCurrency } from "@/lib/currency";

/* ─── helpers ─────────────────────────────────── */
function fmtCard(v: string) { return v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim(); }
function fmtExpiry(v: string) { const d=v.replace(/\D/g,"").slice(0,4); return d.length>=3?d.slice(0,2)+" / "+d.slice(2):d; }

/* ─── Order summary sidebar ───────────────────── */
function OrderSummary() {
  type Row = { id:string; qty:number; product: NonNullable<ReturnType<typeof cartRows>[number]["product"]> };
  const [rows, setRows] = useState<Row[]>([]);
  const { currency } = useCurrency();

  useEffect(() => {
    const raw = cartRows();
    setRows(raw.filter((r): r is Row => r.product !== undefined));
  }, []);

  const subtotal  = rows.reduce((s,r) => s + r.product.price * r.qty, 0);
  const savings   = rows.reduce((s,r) => r.product.was ? s+(r.product.was-r.product.price)*r.qty : s, 0);
  const taxSaved  = Math.round(subtotal * 0.16);

  const demo = [
    { brand:"Dior",  name:"Sauvage EDP",  img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&q=80&auto=format&fit=crop", price:142, qty:1 },
    { brand:"Sony",  name:"WH-1000XM5",   img:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200&q=80&auto=format&fit=crop", price:329, qty:1 },
  ];
  const items = rows.length > 0 ? rows.map(r=>({ brand:r.product.brand, name:r.product.name, img:r.product.img, price:r.product.price, qty:r.qty })) : demo;
  const total = rows.length > 0 ? subtotal : 471;
  const saved = rows.length > 0 ? savings  : 110;
  const tax   = rows.length > 0 ? taxSaved : 75;

  return (
    <aside className="co-summary">
      <h3>Order summary</h3>
      <div className="co-summary-items">
        {items.map((it,i) => (
          <div key={i} className="co-summary-item">
            <img src={it.img} alt={it.name} />
            <div className="info">
              <div className="b">{it.brand}</div>
              <div className="n">{it.name}</div>
              <div className="q">Qty {it.qty}</div>
            </div>
            <div className="pr">{fmtMoney(it.price * it.qty, currency)}</div>
          </div>
        ))}
      </div>
      <div className="co-totals">
        <div className="row"><span>Subtotal</span><span>{fmtMoney(total, currency)}</span></div>
        <div className="row"><span>Delivery</span><span>Free</span></div>
        {saved > 0 && <div className="row tax"><span>Tax (waived)</span><span>−{fmtMoney(tax, currency)}</span></div>}
        <div className="row total"><span>Total</span><span>{fmtMoney(total, currency)}</span></div>
      </div>
      <p className="co-tax-note">Tax-free for travelers · 0% VAT · 0% duty</p>
    </aside>
  );
}

/* ─── Main page ────────────────────────────────── */
type Step = 1 | 2 | 3;

export default function Page() {
  const router  = useRouter();
  const { currency } = useCurrency();
  const panelRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<Step>(1);

  /* step 1 */
  const [collect, setCollect] = useState<"inflight"|"airside"|"arrival">("inflight");

  /* step 2 */
  const [firstName, setFirstName]   = useState("Wanjiku");
  const [lastName,  setLastName]    = useState("Mwangi");
  const [email,     setEmail]       = useState("wanjiku.m@example.com");
  const [phone,     setPhone]       = useState("+254 712 345 678");
  const [passport,  setPassport]    = useState("");
  const [country,   setCountry]     = useState("Kenya");
  const [errors,    setErrors]      = useState<Record<string,string>>({});

  /* step 3 */
  const [payMethod, setPayMethod]   = useState<"card"|"mpesa"|"miles">("card");
  const [cardName,  setCardName]    = useState("Wanjiku Mwangi");
  const [cardNum,   setCardNum]     = useState("4242 4242 4242 4242");
  const [expiry,    setExpiry]      = useState("04 / 28");
  const [cvv,       setCvv]         = useState("123");
  const [postal,    setPostal]      = useState("00100");
  const [mpesaNum,  setMpesaNum]    = useState("+254 712 345 678");
  const [milesNum,  setMilesNum]    = useState("123 456 789");

  /* animated transition */
  const goStep = useCallback((next: Step) => {
    const el = panelRef.current;
    if (!el) { setStep(next); return; }
    const dir = next > step ? -30 : 30;
    gsap.to(el, { opacity:0, x:dir, duration:0.22, ease:"power2.in",
      onComplete: () => {
        setStep(next);
        window.scrollTo({ top: 0, behavior: "smooth" });
        gsap.fromTo(el, { opacity:0, x:-dir }, { opacity:1, x:0, duration:0.3, ease:"power2.out" });
      }
    });
  }, [step]);

  /* validate step 2 */
  const validateStep2 = () => {
    const e: Record<string,string> = {};
    if (!firstName.trim()) e.firstName = "Required";
    if (!lastName.trim())  e.lastName  = "Required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = "Valid email required";
    if (!phone.trim())     e.phone     = "Required";
    if (!passport.trim())  e.passport  = "Required";
    setErrors(e);
    if (Object.keys(e).length === 0) goStep(3);
  };

  /* place order */
  const placeOrder = () => {
    setCart([]);
    router.push("/confirmation");
  };

  /* total for button */
  const rawRows = cartRows().filter(r => r.product);
  const total = rawRows.reduce((s,r) => s + (r.product?.price ?? 0) * r.qty, 0) || 471;

  const COLLECT_OPTIONS = [
    { key:"inflight" as const, h:"In-flight delivery",    d:"Cabin crew will deliver to your seat after take-off. Order must be placed at least 24 hours before departure.", price:"Free" },
    { key:"airside"  as const, h:"JKIA airside pickup",   d:"Collect at the Kenya Airways Duty-Free desk after security at Jomo Kenyatta International. Open 04:30–23:30 daily.", price:"Free" },
    { key:"arrival"  as const, h:"Arrival pickup at JKIA",d:"Collect on landing back in Nairobi — convenient for return travelers. Held for 48 hours.", price:"Free" },
  ];

  return (
    <SiteChrome>
      <div className="checkout-page">
        <div className="container">

          {/* breadcrumb */}
          <div className="breadcrumb" style={{padding:"var(--s-4) 0", fontSize:"var(--fs-xs)", letterSpacing:"0.14em", textTransform:"uppercase", color:"var(--text-faint)"}}>
            <a href="/cart" style={{color:"var(--text-mut)"}}>Bag</a>
            <span style={{margin:"0 var(--s-2)"}}>›</span>
            <span>Checkout</span>
          </div>

          {/* Step indicator */}
          <div className="co-steps">
            {([["01","Travel & collection"],["02","Details"],["03","Payment"]] as [string,string][]).map(([num, lbl], i) => {
              const s = (i + 1) as Step;
              return (
                <div key={num}
                  className={`co-step ${step === s ? "active" : step > s ? "done" : ""}`}
                  onClick={() => step > s && goStep(s)}
                  style={{ cursor: step > s ? "pointer" : "default" }}
                >
                  <span className="co-step-num">{step > s ? "✓" : num}</span>
                  <span className="co-step-lbl">{lbl}</span>
                </div>
              );
            })}
          </div>

          <div className="checkout-grid">
            <div ref={panelRef}>

              {/* ══════════════════════════════════
                  STEP 1 — TRAVEL & COLLECTION
              ══════════════════════════════════ */}
              {step === 1 && (
                <div>
                  <h2 className="co-panel-title">Where shall we <em>deliver</em>?</h2>
                  <p className="co-panel-lead">Choose how you&apos;d like to collect your duty-free order. Both options are tax-exempt for travelers.</p>

                  {COLLECT_OPTIONS.map(opt => (
                    <div key={opt.key}
                      className={`pick-card ${collect === opt.key ? "active" : ""}`}
                      onClick={() => setCollect(opt.key)}
                    >
                      <div className="radio" />
                      <div className="body">
                        <div className="h">{opt.h}</div>
                        <div className="d">{opt.d}</div>
                      </div>
                      <div className="pick-price">{opt.price}</div>
                    </div>
                  ))}

                  <div className="kq-line" />

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Flight number</label>
                      <input className="form-input" placeholder="KQ102" defaultValue="KQ102" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Departure date</label>
                      <input className="form-input" type="date" defaultValue="2026-05-15" />
                    </div>
                  </div>

                  <div className="co-actions">
                    <a href="/cart" className="btn btn-ghost">← Back to bag</a>
                    <button className="btn btn-red" onClick={() => goStep(2)}>Continue to details →</button>
                  </div>
                </div>
              )}

              {/* ══════════════════════════════════
                  STEP 2 — PASSENGER DETAILS
              ══════════════════════════════════ */}
              {step === 2 && (
                <div>
                  <h2 className="co-panel-title">Your <em>details</em></h2>
                  <p className="co-panel-lead">For your boarding-pass verification at collection.</p>

                  <div className="form-row">
                    <div className={`form-group ${errors.firstName ? "has-error":""}`}>
                      <label className="form-label">First name</label>
                      <input className="form-input" value={firstName} onChange={e=>setFirstName(e.target.value)} />
                      {errors.firstName && <span className="form-err">{errors.firstName}</span>}
                    </div>
                    <div className={`form-group ${errors.lastName ? "has-error":""}`}>
                      <label className="form-label">Last name</label>
                      <input className="form-input" value={lastName} onChange={e=>setLastName(e.target.value)} />
                      {errors.lastName && <span className="form-err">{errors.lastName}</span>}
                    </div>
                  </div>
                  <div className={`form-group ${errors.email ? "has-error":""}`} style={{marginTop:"var(--s-4)"}}>
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
                    {errors.email && <span className="form-err">{errors.email}</span>}
                  </div>
                  <div className="form-row" style={{marginTop:"var(--s-4)"}}>
                    <div className={`form-group ${errors.phone ? "has-error":""}`}>
                      <label className="form-label">Mobile</label>
                      <input className="form-input" value={phone} onChange={e=>setPhone(e.target.value)} />
                      {errors.phone && <span className="form-err">{errors.phone}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Flying Blue # <span style={{color:"var(--text-faint)"}}>(optional)</span></label>
                      <input className="form-input" placeholder="123 456 789" />
                    </div>
                  </div>
                  <div className={`form-group ${errors.passport ? "has-error":""}`} style={{marginTop:"var(--s-4)"}}>
                    <label className="form-label">Passport / ID number</label>
                    <input className="form-input" value={passport} onChange={e=>setPassport(e.target.value)} placeholder="As printed on your travel document" />
                    {errors.passport && <span className="form-err">{errors.passport}</span>}
                  </div>
                  <div className="form-row" style={{marginTop:"var(--s-4)"}}>
                    <div className="form-group">
                      <label className="form-label">Country of residence</label>
                      <select className="form-input" value={country} onChange={e=>setCountry(e.target.value)}>
                        {["Kenya","United Kingdom","United States","France","South Africa","UAE","Germany","Japan"].map(c=><option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input className="form-input" defaultValue="Nairobi" />
                    </div>
                  </div>

                  <div className="co-actions">
                    <button className="btn btn-ghost" onClick={() => goStep(1)}>← Back</button>
                    <button className="btn btn-red" onClick={validateStep2}>Continue to payment →</button>
                  </div>
                </div>
              )}

              {/* ══════════════════════════════════
                  STEP 3 — PAYMENT
              ══════════════════════════════════ */}
              {step === 3 && (
                <div>
                  <h2 className="co-panel-title">Secure <em>payment</em></h2>
                  <p className="co-panel-lead">Tax-free total — no VAT or duty applied at checkout.</p>

                  {/* Pay method tabs */}
                  <div className="pay-tabs">
                    {(["card","mpesa","miles"] as const).map(m => (
                      <button key={m} className={payMethod === m ? "active" : ""} onClick={() => setPayMethod(m)}>
                        {m === "card"  && "Card"}
                        {m === "mpesa" && "M-Pesa"}
                        {m === "miles" && "Flying Blue miles"}
                      </button>
                    ))}
                  </div>

                  {/* Card */}
                  {payMethod === "card" && (
                    <div className="pay-panel active">
                      <div className="form-group">
                        <label className="form-label">Cardholder name</label>
                        <input className="form-input" value={cardName} onChange={e=>setCardName(e.target.value)} />
                      </div>
                      <div className="form-group" style={{marginTop:"var(--s-4)"}}>
                        <label className="form-label">Card number</label>
                        <input className="form-input" value={cardNum} onChange={e=>setCardNum(fmtCard(e.target.value))} inputMode="numeric" maxLength={19} placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="ccrow">
                        <div className="form-group">
                          <label className="form-label">Expiry</label>
                          <input className="form-input" value={expiry} onChange={e=>setExpiry(fmtExpiry(e.target.value))} placeholder="MM / YY" maxLength={7} inputMode="numeric" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">CVV</label>
                          <input className="form-input" value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,"").slice(0,4))} maxLength={4} inputMode="numeric" placeholder="•••" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Postal code</label>
                          <input className="form-input" value={postal} onChange={e=>setPostal(e.target.value)} placeholder="00100" />
                        </div>
                      </div>
                      <div className="accepted-cards">
                        <span className="accepted-label">We accept</span>
                        {["VISA","Mastercard","Amex","Union Pay"].map(c=><span key={c} className="accepted-badge">{c}</span>)}
                      </div>
                    </div>
                  )}

                  {/* M-Pesa */}
                  {payMethod === "mpesa" && (
                    <div className="pay-panel active">
                      <div className="mpesa-banner">
                        <div className="mpesa-logo">M-<span>PESA</span></div>
                        <p>Enter your Safaricom M-Pesa number. You will receive a push notification to confirm payment.</p>
                      </div>
                      <div className="form-group" style={{marginTop:"var(--s-5)"}}>
                        <label className="form-label">M-Pesa registered number</label>
                        <input className="form-input" value={mpesaNum} onChange={e=>setMpesaNum(e.target.value)} />
                      </div>
                      <p style={{marginTop:"var(--s-3)",fontSize:"var(--fs-sm)",color:"var(--text-mut)"}}>
                        A payment prompt will be sent to your phone. Approve within 60 seconds.
                      </p>
                    </div>
                  )}

                  {/* Flying Blue miles */}
                  {payMethod === "miles" && (
                    <div className="pay-panel active">
                      <div className="miles-banner">
                        <div className="miles-logo">Flying<span>Blue</span></div>
                        <p>Redeem your Air France–KLM Flying Blue miles for duty-free purchases.</p>
                      </div>
                      <div className="form-group" style={{marginTop:"var(--s-5)"}}>
                        <label className="form-label">Flying Blue number</label>
                        <input className="form-input" value={milesNum} onChange={e=>setMilesNum(e.target.value)} />
                      </div>
                      <p style={{marginTop:"var(--s-3)",fontSize:"var(--fs-sm)",color:"var(--text-mut)"}}>
                        Your balance: <b>184,200 miles</b> · This order will deduct approximately <b>{(total * 100).toLocaleString()} miles</b>.
                      </p>
                    </div>
                  )}

                  {/* Secure lock */}
                  <div className="secure-badge" style={{marginTop:"var(--s-6)"}}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    <span>256-bit TLS encryption · PCI DSS compliant</span>
                  </div>

                  <div className="co-actions">
                    <button className="btn btn-ghost" onClick={() => goStep(2)}>← Back</button>
                    <button className="btn btn-red btn-lg" onClick={placeOrder}>
                      Place tax-free order · {fmtMoney(total, currency)}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <OrderSummary />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
