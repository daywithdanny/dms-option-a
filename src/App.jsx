import React, { useState, useCallback } from "react";


// ─── Tooltip ─────────────────────────────────────────────────────────────────
function Tooltip({ label, children }) {
  const [pos, setPos] = React.useState(null);
  const ref = React.useRef(null);

  function handleEnter() {
    if (ref.current) {
      const r = ref.current.getBoundingClientRect();
      setPos({ top: r.top - 32, left: r.left + r.width / 2 });
    }
  }
  function handleLeave() { setPos(null); }

  return (
    <div ref={ref} style={{ display: "inline-flex" }} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      {children}
      {pos && (
        <div style={{
          position: "fixed", top: pos.top, left: pos.left,
          transform: "translateX(-50%)",
          background: "#1F2937", color: "white",
          fontSize: "11px", fontWeight: "500", whiteSpace: "nowrap",
          padding: "4px 8px", borderRadius: "5px",
          pointerEvents: "none", zIndex: 9999,
          boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
        }}>
          {label}
          <div style={{
            position: "absolute", top: "100%", left: "50%",
            transform: "translateX(-50%)",
            width: 0, height: 0,
            borderLeft: "4px solid transparent",
            borderRight: "4px solid transparent",
            borderTop: "4px solid #1F2937",
          }} />
        </div>
      )}
    </div>
  );
}

// ─── Shared Icons ─────────────────────────────────────────────────────────────
const ThumbUp = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/>
    <path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/>
  </svg>
);
const ThumbDown = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z"/>
    <path d="M17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17"/>
  </svg>
);
const ThumbUpFilled = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/>
    <path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3v11z"/>
  </svg>
);
const ThumbDownFilled = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z"/>
    <path d="M17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17V2z"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
    <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
  </svg>
);
const ListingsIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const SocialIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
  </svg>
);
const WebsiteIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
);
const SEOIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const CheckCircle = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

// ─── Shared data ──────────────────────────────────────────────────────────────
const makeItems = () => [
  { id: 1, category: "Listings", Icon: ListingsIcon, title: "Get listed on 16+ publishers",         description: "Update once, and we'll keep your info consistent everywhere clients search.", cta: "Start now",   dropdown: false, primary: true  },
  { id: 2, category: "Social",   Icon: SocialIcon,   title: "Create posts your clients want to see", description: "We'll suggest topics that fit your business and help prepare engaging content.", cta: "Start now",   dropdown: false, primary: false },
  { id: 3, category: "Website",  Icon: WebsiteIcon,  title: "Get a faster, mobile-ready website",    description: "We'll optimize your site so it loads quickly and looks great on any device.",  cta: "Get started", dropdown: true,  primary: false },
  { id: 4, category: "SEO",      Icon: SEOIcon,      title: "Improve your local search ranking",     description: "Help your business show up when local customers search for your services.",    cta: "Start now",   dropdown: false, primary: false },
];

// ─── Shared Toast ─────────────────────────────────────────────────────────────
function Toast({ message, visible }) {
  return (
    <div style={{
      position: "fixed", top: "20px", right: "20px", zIndex: 2000,
      display: "flex", alignItems: "center", gap: "8px",
      background: "#fff", border: "1px solid #D1FAE5",
      borderLeft: "4px solid #16A34A", borderRadius: "8px",
      padding: "10px 16px", boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
      fontSize: "13px", fontWeight: "500", color: "#166534",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(-8px)",
      transition: "opacity 0.2s ease, transform 0.2s ease",
      pointerEvents: "none",
    }}>
      <span style={{ color: "#16A34A", display: "flex" }}><CheckCircle /></span>
      {message}
    </div>
  );
}

// ─── Shared card shell ────────────────────────────────────────────────────────
function CardShell({ item, removing, liked, disliked, onLike, onDislike, children }) {
  const { Icon, category, title, description, cta, dropdown, primary } = item;
  return (
    <div style={{
      background: "white", border: "1px solid #E5E7EB", borderRadius: "8px",
      padding: "14px 16px", overflow: "hidden",
      maxHeight: removing ? "0px" : "200px",
      opacity: removing ? 0 : 1,
      marginBottom: removing ? 0 : undefined,
      transition: removing ? "max-height 0.26s ease-in, opacity 0.22s ease-in" : "border-color 0.2s ease",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
            <span style={{ color: "#F97316", display: "flex" }}><Icon /></span>
            <span style={{ fontSize: "11.5px", fontWeight: "600", color: "#F97316" }}>{category}</span>
          </div>
          <p style={{ fontSize: "13.5px", fontWeight: "600", color: "#111827", marginBottom: "3px" }}>{title}</p>
          <p style={{ fontSize: "12.5px", color: "#374151", lineHeight: "1.45" }}>{description}</p>
        </div>
        <div style={{ flexShrink: 0 }}>
          {primary ? (
            <button style={{ padding: "7px 14px", background: "#F97316", border: "none", borderRadius: "6px", color: "white", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta}</button>
          ) : dropdown ? (
            <button style={{ display: "flex", alignItems: "center", gap: "4px", padding: "7px 12px", border: "1.5px solid #F97316", borderRadius: "6px", background: "white", color: "#F97316", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta} <ChevronDown /></button>
          ) : (
            <button style={{ padding: "7px 12px", border: "1.5px solid #F97316", borderRadius: "6px", background: "white", color: "#F97316", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta}</button>
          )}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px", paddingTop: "10px", borderTop: "1px solid #F3F4F6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <Tooltip label="Helpful">
            <button onClick={onLike} style={{ display: "flex", alignItems: "center", background: liked ? "#F0FDF4" : "none", border: liked ? "1px solid #BBF7D0" : "1px solid transparent", borderRadius: "6px", padding: "4px 7px", color: liked ? "#16A34A" : "#374151", cursor: "pointer", transition: "all 0.15s" }}>
              <ThumbUp size={16} />
            </button>
          </Tooltip>
          <Tooltip label="Not helpful">
            <button onClick={onDislike} style={{ display: "flex", alignItems: "center", background: disliked ? "#FEF2F2" : "none", border: disliked ? "1px solid #FECACA" : "1px solid transparent", borderRadius: "6px", padding: "4px 7px", color: disliked ? "#DC2626" : "#374151", cursor: "pointer", transition: "all 0.15s" }}>
              <ThumbDown size={16} />
            </button>
          </Tooltip>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Shared feedback chips modal ──────────────────────────────────────────────
function FeedbackChipsModal({ item, chip, setChip, otherText, setOtherText, onClose, onSend }) {
  const chips = ["Not relevant", "Already done", "Not clear", "Not valuable"];
  const canSubmit = chip !== null || otherText.trim().length > 0;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: "14px", padding: "24px", width: "380px", maxWidth: "92vw", boxShadow: "0 24px 60px rgba(0,0,0,0.16)" }}>
        
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#111827", marginBottom: "4px" }}>What's wrong with this one?</h3>
        <p style={{ fontSize: "12.5px", color: "#374151", marginBottom: "16px", lineHeight: "1.4" }}>{item.title}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
          {chips.map(c => (
            <button key={c} onClick={() => setChip(chip === c ? null : c)} style={{ padding: "7px 14px", borderRadius: "20px", fontSize: "13px", cursor: "pointer", border: chip === c ? "1.5px solid #F97316" : "1.5px solid #E5E7EB", background: chip === c ? "#FFF7ED" : "white", color: chip === c ? "#EA580C" : "#374151", fontWeight: chip === c ? "600" : "400", transition: "all 0.15s", whiteSpace: "nowrap" }}>{c}</button>
          ))}
        </div>
        <input type="text" value={otherText} onChange={e => setOtherText(e.target.value)} placeholder="Other" style={{ width: "100%", padding: "8px 11px", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", outline: "none", boxSizing: "border-box" }} />
        <p style={{ fontSize: "11px", color: "#374151", marginTop: "5px", marginBottom: "16px" }}>Select an option or add a comment to send feedback.</p>
        {onSend.removeBlock}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onClose} style={{ padding: "8px 16px", background: "white", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", cursor: "pointer", fontWeight: "500" }}>Cancel</button>
          <button onClick={canSubmit ? onSend.submit : undefined} style={{ padding: "8px 20px", border: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", background: canSubmit ? "#F97316" : "#F3F4F6", color: canSubmit ? "white" : "#374151", cursor: canSubmit ? "pointer" : "not-allowed", transition: "background 0.15s, color 0.15s" }}>Send feedback</button>
        </div>
      </div>
    </div>
  );
}

// ─── Shared panel wrapper ─────────────────────────────────────────────────────
function Panel({ label, description, items, children }) {
  return (
    <div style={{ maxWidth: "560px", margin: "0 auto" }}>

      <div style={{ background: "#3D3070", borderRadius: "9px", padding: "16px 20px", marginBottom: "10px" }}>
        <h2 style={{ fontSize: "16px", fontWeight: "700", color: "white", marginBottom: "3px" }}>Recommended actions</h2>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Personalized recommendations to help you grow your business.</p>
      </div>
      {items.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>{children}</div>
      ) : (
        <div style={{ textAlign: "center", padding: "48px 24px" }}>
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>✓</div>
          <p style={{ fontSize: "14px", fontWeight: "600", color: "#374151", marginBottom: "4px" }}>All caught up!</p>
          <p style={{ fontSize: "12.5px", color: "#374151" }}>Check back next week for new recommendations.</p>
        </div>
      )}
    </div>
  );
}

function ConfirmModalA({ title, onCancel, onConfirm }) {
  return (
    <div onClick={onCancel} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: "14px", padding: "24px", width: "340px", maxWidth: "92vw", boxShadow: "0 24px 60px rgba(0,0,0,0.18)" }}>
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#111827", marginBottom: "6px" }}>Remove this action?</h3>
        <p style={{ fontSize: "12.5px", color: "#374151", marginBottom: "18px", lineHeight: "1.4" }}>{title}</p>
        <p style={{ fontSize: "13px", color: "#374151", lineHeight: "1.5", marginBottom: "22px" }}>It'll be gone from your list. This can't be undone.</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onCancel} style={{ padding: "8px 16px", background: "white", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", cursor: "pointer", fontWeight: "500" }}>Keep it</button>
          <button onClick={onConfirm} style={{ padding: "8px 18px", background: "#DC2626", border: "none", borderRadius: "7px", fontSize: "13px", color: "white", cursor: "pointer", fontWeight: "600" }}>Yes, remove</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// OPTION E — Stateless thumbs, modal always triggers, remove via negative modal
// ═══════════════════════════════════════════════════════════════════════════════
function ThumbsUpModalE({ item, onClose, onSubmit }) {
  const [text, setText] = useState("");
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: "14px", padding: "24px", width: "360px", maxWidth: "92vw", boxShadow: "0 24px 60px rgba(0,0,0,0.16)" }}>
        
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#111827", marginBottom: "4px" }}>Glad this was helpful!</h3>
        <p style={{ fontSize: "12.5px", color: "#374151", marginBottom: "16px", lineHeight: "1.4" }}>{item.title}</p>
        <textarea
          value={text} onChange={e => setText(e.target.value)}
          placeholder="What did you find most useful? (optional)"
          rows={3}
          style={{ width: "100%", padding: "8px 11px", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", outline: "none", resize: "none", boxSizing: "border-box", fontFamily: "inherit", lineHeight: "1.5", marginBottom: "16px" }}
        />
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onClose} style={{ padding: "8px 16px", background: "white", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", cursor: "pointer", fontWeight: "500" }}>Cancel</button>
          <button onClick={onSubmit} style={{ padding: "8px 20px", background: "#F97316", border: "none", borderRadius: "7px", fontSize: "13px", color: "white", cursor: "pointer", fontWeight: "600" }}>Send feedback</button>
        </div>
      </div>
    </div>
  );
}

function ThumbsDownModalE({ item, onClose, onSubmit, onRemove }) {
  const [chip, setChip]             = useState(null);
  const [text, setText]             = useState("");
  const [wantsRemove, setWantsRemove] = useState(false);
  const chips = ["Not relevant", "Already done", "Not clear", "Not valuable"];
  const canSubmit = chip !== null || text.trim().length > 0 || wantsRemove;
  const ctaLabel = wantsRemove && !chip && !text.trim() ? "Remove item" : wantsRemove ? "Remove & send feedback" : "Send feedback";

  function handleSubmit() {
    if (!canSubmit) return;
    if (wantsRemove) { onRemove(); } else { onSubmit(); }
  }

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: "14px", padding: "24px", width: "380px", maxWidth: "92vw", boxShadow: "0 24px 60px rgba(0,0,0,0.16)" }}>
        
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#111827", marginBottom: "4px" }}>What's wrong with this one?</h3>
        <p style={{ fontSize: "12.5px", color: "#374151", marginBottom: "16px", lineHeight: "1.4" }}>{item.title}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
          {chips.map(c => (
            <button key={c} onClick={() => setChip(chip === c ? null : c)} style={{
              padding: "7px 14px", borderRadius: "20px", fontSize: "13px",
              cursor: "pointer", whiteSpace: "nowrap",
              border: chip === c ? "1.5px solid #F97316" : "1.5px solid #E5E7EB",
              background: chip === c ? "#FFF7ED" : "white",
              color: chip === c ? "#EA580C" : "#374151",
              fontWeight: chip === c ? "600" : "400", transition: "all 0.15s",
            }}>{c}</button>
          ))}
        </div>

        <textarea
          value={text} onChange={e => setText(e.target.value)}
          placeholder="Anything else? (optional)"
          rows={2}
          style={{ width: "100%", padding: "8px 11px", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", outline: "none", resize: "none", boxSizing: "border-box", fontFamily: "inherit", lineHeight: "1.5", marginBottom: "14px" }}
        />

        {/* Remove checkbox */}
        <label onClick={() => setWantsRemove(v => !v)} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "12px 14px", borderRadius: "8px", border: wantsRemove ? "1.5px solid #FECACA" : "1.5px solid #F3F4F6", background: wantsRemove ? "#FEF2F2" : "#FAFAFA", cursor: "pointer", marginBottom: "20px", transition: "all 0.15s", userSelect: "none" }}>
          <div style={{ width: "16px", height: "16px", borderRadius: "4px", border: wantsRemove ? "none" : "1.5px solid #D1D5DB", background: wantsRemove ? "#DC2626" : "white", flexShrink: 0, marginTop: "1px", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
            {wantsRemove && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><polyline points="1.5,6 4.5,9 10.5,3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>
                  <p style={{ fontSize: "13px", fontWeight: "500", color: wantsRemove ? "#991B1B" : "#374151", margin: 0, lineHeight: "1.3" }}>Remove this action item</p>
                </div>
            <p style={{ fontSize: "11.5px", color: "#374151", margin: "2px 0 0", lineHeight: "1.4" }}>Permanently removed — can't be undone.</p>
          </div>
        </label>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onClose} style={{ padding: "8px 16px", background: "white", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", cursor: "pointer", fontWeight: "500" }}>Cancel</button>
          <button onClick={handleSubmit} style={{
            padding: "8px 20px", border: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600",
            background: canSubmit ? (wantsRemove ? "#DC2626" : "#F97316") : "#F3F4F6",
            color: canSubmit ? "white" : "#374151",
            cursor: canSubmit ? "pointer" : "not-allowed",
            transition: "background 0.2s, color 0.15s",
          }}>{ctaLabel}</button>
        </div>
      </div>
    </div>
  );
}

function CardE({ item, onRemove, onToast }) {
  const [removing, setRemoving]         = useState(false);
  const [upModal, setUpModal]           = useState(false);
  const [downModal, setDownModal]       = useState(false);
  const { Icon, category, title, description, cta, dropdown, primary } = item;

  function handleRemove() {
    setDownModal(false);
    setRemoving(true);
    onToast("Action item removed.");
    setTimeout(() => onRemove(item.id), 260);
  }
  function handleUpSubmit()   { setUpModal(false);   onToast("Thanks for your feedback!"); }
  function handleDownSubmit() { setDownModal(false);  onToast("Thanks for your feedback!"); }

  return (
    <>
      {upModal   && <ThumbsUpModalE   item={item} onClose={() => setUpModal(false)}   onSubmit={handleUpSubmit} />}
      {downModal && <ThumbsDownModalE item={item} onClose={() => setDownModal(false)} onSubmit={handleDownSubmit} onRemove={handleRemove} />}

      <div style={{
        background: "white", border: "1px solid #E5E7EB", borderRadius: "8px",
        padding: "14px 16px", overflow: "hidden",
        maxHeight: removing ? "0px" : "200px",
        opacity: removing ? 0 : 1,
        transition: removing ? "max-height 0.26s ease-in, opacity 0.22s ease-in" : "none",
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <span style={{ color: "#F97316", display: "flex" }}><Icon /></span>
              <span style={{ fontSize: "11.5px", fontWeight: "600", color: "#F97316" }}>{category}</span>
            </div>
            <p style={{ fontSize: "13.5px", fontWeight: "600", color: "#111827", marginBottom: "3px" }}>{title}</p>
            <p style={{ fontSize: "12.5px", color: "#374151", lineHeight: "1.45" }}>{description}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "24px", flexShrink: 0 }}>
            {primary ? (
              <button style={{ padding: "7px 14px", background: "#F97316", border: "none", borderRadius: "6px", color: "white", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta}</button>
            ) : dropdown ? (
              <button style={{ display: "flex", alignItems: "center", gap: "4px", padding: "7px 12px", border: "1.5px solid #F97316", borderRadius: "6px", background: "white", color: "#F97316", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta} <ChevronDown /></button>
            ) : (
              <button style={{ padding: "7px 12px", border: "1.5px solid #F97316", borderRadius: "6px", background: "white", color: "#F97316", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta}</button>
            )}
            {/* Stateless thumbs below CTA */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Tooltip label="Helpful">
                <button onClick={() => setUpModal(true)} style={{ display: "flex", alignItems: "center", background: "none", border: "1px solid transparent", borderRadius: "6px", padding: "4px 6px", color: "#374151", cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#16A34A"; e.currentTarget.style.background = "#F0FDF4"; e.currentTarget.style.borderColor = "#BBF7D0"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#374151"; e.currentTarget.style.background = "none"; e.currentTarget.style.borderColor = "transparent"; }}
                >
                  <ThumbUp size={16} />
                </button>
              </Tooltip>
              <Tooltip label="Not helpful">
                <button onClick={() => setDownModal(true)} style={{ display: "flex", alignItems: "center", background: "none", border: "1px solid transparent", borderRadius: "6px", padding: "4px 6px", color: "#374151", cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#DC2626"; e.currentTarget.style.background = "#FEF2F2"; e.currentTarget.style.borderColor = "#FECACA"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#374151"; e.currentTarget.style.background = "none"; e.currentTarget.style.borderColor = "transparent"; }}
                >
                  <ThumbDown size={16} />
                </button>
              </Tooltip>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function OptionEPanel({ onToast }) {
  const [items, setItems] = useState(makeItems);
  const remove = useCallback(id => setItems(p => p.filter(i => i.id !== id)), []);
  return (
    <Panel label="Option A" description="Stateless thumbs — every click opens a modal. No selected state on the card. Removal lives inside the negative feedback modal." items={items}>
      {items.map(item => <CardE key={item.id} item={item} onRemove={remove} onToast={onToast} />)}
    </Panel>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// OPTION A2 — Re-click 👎 always reopens modal (pre-filled), "Clear feedback" inside
// ═══════════════════════════════════════════════════════════════════════════════
function FeedbackModalA2({ item, chip, setChip, otherText, setOtherText, hasPriorFeedback, onClose, onDone, onRemove, onClear }) {
  const [wantsRemove, setWantsRemove] = useState(false);
  const chips = ["Not relevant", "Already done", "Not clear", "Not valuable"];
  const canSubmit = chip !== null || otherText.trim().length > 0 || wantsRemove;
  const ctaLabel = wantsRemove && !chip && !otherText.trim() ? "Remove item" : wantsRemove ? "Remove & send feedback" : "Send feedback";

  function handleSubmit() {
    if (!canSubmit) return;
    if (wantsRemove) { onRemove(); } else { onDone(); }
  }

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: "14px", padding: "24px", width: "380px", maxWidth: "92vw", boxShadow: "0 24px 60px rgba(0,0,0,0.16)" }}>
        
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#111827", marginBottom: "4px" }}>What's wrong with this one?</h3>
        <p style={{ fontSize: "12.5px", color: "#374151", marginBottom: "16px", lineHeight: "1.4" }}>{item.title}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
          {chips.map(c => (
            <button key={c} onClick={() => setChip(chip === c ? null : c)} style={{ padding: "7px 14px", borderRadius: "20px", fontSize: "13px", cursor: "pointer", border: chip === c ? "1.5px solid #F97316" : "1.5px solid #E5E7EB", background: chip === c ? "#FFF7ED" : "white", color: chip === c ? "#EA580C" : "#374151", fontWeight: chip === c ? "600" : "400", transition: "all 0.15s", whiteSpace: "nowrap" }}>{c}</button>
          ))}
        </div>

        <input type="text" value={otherText} onChange={e => setOtherText(e.target.value)} placeholder="Other" style={{ width: "100%", padding: "8px 11px", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", outline: "none", boxSizing: "border-box" }} />
        <p style={{ fontSize: "11px", color: "#374151", marginTop: "5px", marginBottom: "16px" }}>Select an option or add a comment to send feedback.</p>

        {/* Remove checkbox */}
        <label onClick={() => setWantsRemove(v => !v)} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "12px 14px", borderRadius: "8px", border: wantsRemove ? "1.5px solid #FECACA" : "1.5px solid #F3F4F6", background: wantsRemove ? "#FEF2F2" : "#FAFAFA", cursor: "pointer", marginBottom: "20px", transition: "all 0.15s", userSelect: "none" }}>
          <div style={{ width: "16px", height: "16px", borderRadius: "4px", border: wantsRemove ? "none" : "1.5px solid #D1D5DB", background: wantsRemove ? "#DC2626" : "white", flexShrink: 0, marginTop: "1px", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
            {wantsRemove && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><polyline points="1.5,6 4.5,9 10.5,3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>
                  <p style={{ fontSize: "13px", fontWeight: "500", color: wantsRemove ? "#991B1B" : "#374151", margin: 0, lineHeight: "1.3" }}>Remove this action item</p>
                </div>
            <p style={{ fontSize: "11.5px", color: "#374151", margin: "2px 0 0", lineHeight: "1.4" }}>Permanently removed — can't be undone.</p>
          </div>
        </label>

        <div style={{ display: "flex", alignItems: "center", justifyContent: hasPriorFeedback ? "space-between" : "flex-end", gap: "10px" }}>
          {hasPriorFeedback && (
            <button onClick={onClear} style={{ background: "none", border: "none", fontSize: "12px", color: "#374151", cursor: "pointer", padding: 0, textDecoration: "underline", textUnderlineOffset: "2px" }}>
              Clear feedback
            </button>
          )}
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={onClose} style={{ padding: "8px 16px", background: "white", border: "1px solid #E5E7EB", borderRadius: "7px", fontSize: "13px", color: "#374151", cursor: "pointer", fontWeight: "500" }}>Cancel</button>
            <button onClick={handleSubmit} style={{ padding: "8px 20px", border: "none", borderRadius: "7px", fontSize: "13px", fontWeight: "600", background: canSubmit ? (wantsRemove ? "#DC2626" : "#F97316") : "#F3F4F6", color: canSubmit ? "white" : "#374151", cursor: canSubmit ? "pointer" : "not-allowed", transition: "background 0.2s, color 0.15s" }}>{ctaLabel}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardA2({ item, onRemove, onToast }) {
  const [liked, setLiked]           = useState(false);
  const [disliked, setDisliked]     = useState(false);
  const [modal, setModal]           = useState(false);
  const [removing, setRemoving]     = useState(false);
  const [chip, setChip]             = useState(null);
  const [otherText, setOtherText]   = useState("");

  // re-click when active always reopens modal
  function handleLike()    { if (liked) { setLiked(false); return; } setLiked(true); setDisliked(false); onToast("Thanks for your feedback!"); }
  function handleDislike() { setModal(true); }
  function handleDone()    { setModal(false); setDisliked(true); setLiked(false); onToast("Thanks for your feedback!"); }
  function handleRemove()  { setModal(false); setRemoving(true); onToast("Action item removed."); setTimeout(() => onRemove(item.id), 260); }
  function handleClear()   { setModal(false); setDisliked(false); setChip(null); setOtherText(""); }

  const { Icon, category, title, description, cta, dropdown, primary } = item;
  return (
    <>
      {modal && (
        <FeedbackModalA2
          item={item}
          chip={chip} setChip={setChip}
          otherText={otherText} setOtherText={setOtherText}
          hasPriorFeedback={disliked}
          onClose={() => setModal(false)}
          onDone={handleDone}
          onRemove={handleRemove}
          onClear={handleClear}
        />
      )}
      <div style={{
        background: "white", border: "1px solid #E5E7EB", borderRadius: "8px",
        padding: "14px 16px", overflow: "hidden",
        maxHeight: removing ? "0px" : "200px", opacity: removing ? 0 : 1,
        transition: removing ? "max-height 0.26s ease-in, opacity 0.22s ease-in" : "border-color 0.2s ease",
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <span style={{ color: "#F97316", display: "flex" }}><Icon /></span>
              <span style={{ fontSize: "11.5px", fontWeight: "600", color: "#F97316" }}>{category}</span>
            </div>
            <p style={{ fontSize: "13.5px", fontWeight: "600", color: "#111827", marginBottom: "3px" }}>{title}</p>
            <p style={{ fontSize: "12.5px", color: "#374151", lineHeight: "1.45" }}>{description}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "24px", flexShrink: 0 }}>
            {primary ? (
              <button style={{ padding: "7px 14px", background: "#F97316", border: "none", borderRadius: "6px", color: "white", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta}</button>
            ) : dropdown ? (
              <button style={{ display: "flex", alignItems: "center", gap: "4px", padding: "7px 12px", border: "1.5px solid #F97316", borderRadius: "6px", background: "white", color: "#F97316", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta} <ChevronDown /></button>
            ) : (
              <button style={{ padding: "7px 12px", border: "1.5px solid #F97316", borderRadius: "6px", background: "white", color: "#F97316", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>{cta}</button>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Tooltip label="Helpful">
                <button onClick={handleLike} style={{ display: "flex", alignItems: "center", background: liked ? "#F0FDF4" : "none", border: liked ? "1px solid #BBF7D0" : "1px solid transparent", borderRadius: "6px", padding: "4px 6px", color: liked ? "#16A34A" : "#374151", cursor: "pointer", transition: "all 0.15s" }}>
                  <ThumbUp size={16} />
                </button>
              </Tooltip>
              <Tooltip label="Not helpful">
                <button onClick={handleDislike} style={{ display: "flex", alignItems: "center", background: disliked ? "#FEF2F2" : "none", border: disliked ? "1px solid #FECACA" : "1px solid transparent", borderRadius: "6px", padding: "4px 6px", color: disliked ? "#DC2626" : "#374151", cursor: "pointer", transition: "all 0.15s" }}>
                  <ThumbDown size={16} />
                </button>
              </Tooltip>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function OptionA2Panel({ onToast }) {
  const [items, setItems] = useState(makeItems);
  const remove = useCallback(id => setItems(p => p.filter(i => i.id !== id)), []);
  return (
    <Panel label="Option C2" description="Re-clicking 👎 always reopens the modal pre-filled. A quiet 'Clear feedback' link inside the modal lets users undo intentionally." items={items}>
      {items.map(item => <CardA2 key={item.id} item={item} onRemove={remove} onToast={onToast} />)}
    </Panel>
  );
}


export default function App() {
  const [toast, setToast] = useState({ visible: false, message: "" });
  const showToast = useCallback((msg) => {
    setToast({ visible: true, message: msg });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
  }, []);
  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: "#F9FAFB", minHeight: "100vh", padding: "28px 24px" }}>
      <Toast message={toast.message} visible={toast.visible} />
      <OptionEPanel onToast={showToast} />
    </div>
  );
}
