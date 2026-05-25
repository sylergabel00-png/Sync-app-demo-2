import { useState } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg:"#07090F", surface:"rgba(255,255,255,0.03)", surfaceHi:"rgba(255,255,255,0.055)",
  border:"rgba(255,255,255,0.07)", borderHi:"rgba(255,255,255,0.14)",
  text:"#FFFFFF", mid:"#8A94B4", sub:"#4A5578",
  purple:"#7B2FFF", orange:"#FF4D00", green:"#00D97E", cyan:"#00C2FF", gold:"#FFB800",
};


// ─── CONNECT SOCIALS PROMPT ───────────────────────────────────────────────────
// Slides up once on first platform entry. Role-aware. Fully dismissible.
const ConnectSocialsPrompt = ({ role, onDismiss, onConnect }) => {
  const ROLE_COLORS = {fan:"#7B2FFF",brand:"#FF4D00",agent:"#00D97E",school:"#00C2FF",athlete:"#FFB800"};
  const rc = ROLE_COLORS[role]||"#7B2FFF";

  const PLATFORMS = [
    { id:"instagram", label:"Instagram", color:"#E1306C",
      icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg> },
    { id:"tiktok",    label:"TikTok",    color:"#FFFFFF",
      icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/></svg> },
    { id:"youtube",   label:"YouTube",   color:"#FF0000",
      icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="3"/><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"/></svg> },
    { id:"twitter",   label:"Twitter/X", color:"#1DA1F2",
      icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg> },
  ];

  // Role-specific messaging
  const CONFIG = {
    athlete: {
      headline: "Claim your profile",
      sub: "Connect your socials to verify ownership, unlock your full analytics dashboard, and see how your collabs are performing.",
      cta: "Connect & Claim →",
      showAll: true,
    },
    fan: {
      headline: "Personalize your feed",
      sub: "Connect Instagram or TikTok to follow athletes you care about and get collab alerts when they post new brand deals.",
      cta: "Connect Account →",
      showAll: false,
    },
    brand: {
      headline: "Connect your brand accounts",
      sub: "Link your social profiles so Sync can surface your own collab history and benchmark against competitors automatically.",
      cta: "Connect Accounts →",
      showAll: true,
    },
    agent: {
      headline: "Optional: Connect your socials",
      sub: "Not required for agents — your value is in your client data. Connect if you want to follow collab activity directly.",
      cta: "Connect →",
      showAll: false,
    },
    school: {
      headline: "Optional: Connect department accounts",
      sub: "Link your athletic department social accounts to monitor official school content alongside your roster.",
      cta: "Connect →",
      showAll: false,
    },
  };

  const cfg = CONFIG[role]||CONFIG.fan;
  const platforms = cfg.showAll ? PLATFORMS : PLATFORMS.slice(0,2);
  const [connecting, setConnecting] = useState(null);
  const [connected, setConnected] = useState([]);

  const handleConnect = (id) => {
    setConnecting(id);
    setTimeout(()=>{
      setConnecting(null);
      setConnected(prev=>[...prev,id]);
    }, 1400);
  };

  return (
    <>
      {/* Backdrop */}
      <div onClick={onDismiss} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:300,backdropFilter:"blur(4px)"}}/>

      {/* Sheet */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"#0D0F18",borderTop:`2px solid ${rc}44`,borderRadius:"20px 20px 0 0",zIndex:301,animation:"slideUp .3s cubic-bezier(0.34,1.1,0.64,1)"}}>
        {/* Handle */}
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 4px"}}>
          <div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)"}}/>
        </div>

        <div style={{padding:"16px 22px 40px"}}>
          {/* Header */}
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:18}}>
            <div style={{flex:1,paddingRight:12}}>
              <div style={{fontSize:22,fontWeight:900,color:C.text,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.3,marginBottom:6}}>
                {cfg.headline}
              </div>
              <div style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.6}}>
                {cfg.sub}
              </div>
            </div>
            <button onClick={onDismiss} style={{background:"rgba(255,255,255,0.06)",border:`1px solid ${C.border}`,borderRadius:8,padding:"6px 10px",cursor:"pointer",flexShrink:0}}>
              <span style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>Skip</span>
            </button>
          </div>

          {/* Platform connect buttons */}
          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:18}}>
            {platforms.map(p=>{
              const isConnected = connected.includes(p.id);
              const isConnecting = connecting===p.id;
              return (
                <button key={p.id} onClick={()=>!isConnected&&handleConnect(p.id)}
                  style={{background:isConnected?`${p.color}14`:"rgba(255,255,255,0.04)",border:`1.5px solid ${isConnected?p.color+"55":C.border}`,borderRadius:14,padding:"13px 16px",cursor:isConnected?"default":"pointer",display:"flex",alignItems:"center",gap:14,transition:"all .2s",textAlign:"left"}}>
                  <div style={{width:42,height:42,borderRadius:11,background:isConnected?`${p.color}20`:"rgba(255,255,255,0.06)",border:`1px solid ${isConnected?p.color+"44":C.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:isConnected?p.color:C.sub,transition:"all .2s"}}>
                    {p.icon}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:800,color:isConnected?"#FFF":"#C0C8D0",fontFamily:"'Barlow Condensed',sans-serif"}}>{p.label}</div>
                    <div style={{fontSize:11,color:isConnected?p.color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>
                      {isConnected?"Connected ✓":isConnecting?"Connecting...":"Tap to connect"}
                    </div>
                  </div>
                  {isConnecting&&(
                    <div style={{width:20,height:20,borderRadius:"50%",border:`2px solid ${p.color}33`,borderTop:`2px solid ${p.color}`,animation:"spin .8s linear infinite",flexShrink:0}}/>
                  )}
                  {isConnected&&(
                    <div style={{width:24,height:24,borderRadius:"50%",background:`${p.color}20`,border:`1.5px solid ${p.color}55`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={p.color} strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Privacy note */}
          <div style={{display:"flex",alignItems:"flex-start",gap:8,padding:"12px 14px",background:"rgba(255,255,255,0.02)",border:`1px solid ${C.border}`,borderRadius:10,marginBottom:18}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="1.5" strokeLinecap="round" style={{flexShrink:0,marginTop:1}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>
              Sync only reads public post data and basic profile info. We never post on your behalf or store your login credentials.
            </span>
          </div>

          {/* Primary CTA */}
          <button onClick={connected.length>0?onConnect:onDismiss}
            style={{width:"100%",background:connected.length>0?`linear-gradient(135deg,${rc},${rc}99)`:"rgba(255,255,255,0.06)",border:"none",borderRadius:14,padding:"15px 0",fontSize:13,fontWeight:800,color:connected.length>0?"#FFF":C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",transition:"all .3s"}}>
            {connected.length>0?cfg.cta:"Maybe Later →"}
          </button>
        </div>
      </div>
    </>
  );
};

// ─── APP STATE REFS (for profile avatar access in page headers) ───────────────
let _setProfileOpen = () => {};
let _setShowConnect = () => {};
let _role = "fan";


// ─── MOCK ATHLETE SEARCH ──────────────────────────────────────────────────────
const ATHLETES = [
  { name:"Travis Pastrana",   handle:"@travispastrana",  sport:"Motorsports",       avatar:"TP", color:"#00D100", followers:"2.1M", collabs:28 },
  { name:"Livvy Dunne",       handle:"@livvydunne",      sport:"Gymnastics · LSU",  avatar:"LD", color:"#7B2FFF", followers:"4.2M", collabs:24 },
  { name:"Bryce Young",       handle:"@bryceyoung9",     sport:"Football · Alabama",avatar:"BY", color:"#9E1B32", followers:"1.8M", collabs:12 },
  { name:"Paige Bueckers",    handle:"@paigebueckers1",  sport:"Basketball · UConn",avatar:"PB", color:"#002868", followers:"1.4M", collabs:19 },
  { name:"Oliver Solberg",    handle:"@oliversolberg01", sport:"Rally · Pro",       avatar:"OS", color:"#00AA00", followers:"890K", collabs:18 },
  { name:"Ken Roczen",        handle:"@kenroczen94",     sport:"Motorsports",       avatar:"KR", color:"#FF4D00", followers:"1.7M", collabs:87 },
  { name:"Alyssa Nix",        handle:"@alyssanix7",      sport:"Softball · Oregon", avatar:"AN", color:"#007030", followers:"44K",  collabs:6  },
  { name:"Will Anderson Jr.", handle:"@will_anderson31", sport:"Football · Alabama",avatar:"WA", color:"#9E1B32", followers:"620K", collabs:8  },
  { name:"Angel Reese",       handle:"@angelreese10",    sport:"Basketball",        avatar:"AR", color:"#461D7C", followers:"2.8M", collabs:31 },
  { name:"Haleigh Bryant",    handle:"@haleighbryant_",  sport:"Gymnastics · LSU",  avatar:"HB", color:"#461D7C", followers:"890K", collabs:14 },
];

const searchAthletes = (q) => {
  if(!q||q.length<2) return [];
  const l=q.toLowerCase();
  return ATHLETES.filter(a=>
    a.name.toLowerCase().includes(l)||
    a.handle.toLowerCase().includes(l)||
    a.sport.toLowerCase().includes(l)
  ).slice(0,5);
};

// ─── ROLES ───────────────────────────────────────────────────────────────────
const ROLES = [
  { id:"fan",     icon:"zap",      label:"Sports Fan",           sub:"Browse athlete brand collabs",          color:"#7B2FFF", listLabel:null       },
  { id:"brand",   icon:"tag",      label:"Brand",                sub:"Track campaigns and competitors",       color:"#FF4D00", listLabel:null       },
  { id:"agent",   icon:"shield",   label:"Agent / Advisor",      sub:"Pull reports for your client roster",   color:"#00D97E", listLabel:"Client List" },
  { id:"school",  icon:"building", label:"Athletic Department",  sub:"Monitor your full roster NIL activity", color:"#00C2FF", listLabel:"Roster Group" },
  { id:"athlete", icon:"fire",     label:"Athlete",              sub:"See your own collab analytics",         color:"#FFB800", listLabel:null       },
];

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
const ProgressBar = ({ step }) => (
  <div style={{ display:"flex", gap:5, padding:"0 24px", marginBottom:4 }}>
    {[1,2,3].map(i=>(
      <div key={i} style={{ flex:1, height:3, borderRadius:2, background:i<=step?"linear-gradient(90deg,#7B2FFF,#FF4D00)":"rgba(255,255,255,0.08)", transition:"background .4s" }}/>
    ))}
  </div>
);

const INP = { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:14, padding:"14px 16px", fontSize:14, color:"#FFF", fontFamily:"'Barlow',sans-serif", width:"100%", outline:"none", boxSizing:"border-box" };

// ─── SCREEN 1 — SPLASH ────────────────────────────────────────────────────────
const Splash = ({ onNext }) => (
  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"100vh", padding:"40px 28px", background:C.bg, backgroundImage:"radial-gradient(ellipse at 50% 25%,rgba(123,47,255,0.2) 0%,transparent 60%)", textAlign:"center" }}>
    <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:14, marginBottom:32, animation:"fadeUp .6s ease both" }}>
      <Bolt size={76}/><Wordmark h={40}/>
    </div>
    <div style={{ animation:"fadeUp .6s .1s ease both" }}>
      <h1 style={{ fontSize:28, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:.5, lineHeight:1.15, marginBottom:12 }}>
        Every collab.<br/>Every platform.<br/>
        <span style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>One place.</span>
      </h1>
      <p style={{ fontSize:14, color:C.mid, fontFamily:"'Barlow',sans-serif", lineHeight:1.7, marginBottom:40, maxWidth:300, margin:"0 auto 40px" }}>
        The operating system for athlete brand partnerships. Free to start.
      </p>
    </div>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:40, width:"100%", maxWidth:340, animation:"fadeUp .6s .15s ease both" }}>
      {[{v:"1,468",l:"Collabs"},{v:"1.2B",l:"Impressions"},{v:"7.9%",l:"Avg Eng"}].map(s=>(
        <div key={s.l} style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${C.border}`, borderRadius:12, padding:"12px 8px" }}>
          <div style={{ fontSize:18, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{s.v}</div>
          <div style={{ fontSize:9, color:C.sub, fontFamily:"'Barlow',sans-serif", textTransform:"uppercase", letterSpacing:.7, marginTop:2 }}>{s.l}</div>
        </div>
      ))}
    </div>
    <div style={{ width:"100%", maxWidth:340, animation:"fadeUp .6s .2s ease both" }}>
      <button onClick={onNext} style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:16, padding:"17px 0", fontSize:15, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.4, textTransform:"uppercase", cursor:"pointer", width:"100%" }}>
        Get Started Free →
      </button>
      <p style={{ fontSize:11, color:"#2A3050", fontFamily:"'Barlow',sans-serif", marginTop:14 }}>No credit card required</p>
    </div>
  </div>
);

// ─── SCREEN 2 — ACCOUNT + ROLE ────────────────────────────────────────────────
const AccountScreen = ({ onNext, data, setData }) => {
  const [form, setForm] = useState({ email:data.email||"", password:data.password||"", role:data.role||null });
  const [showPw, setShowPw] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const upd = (k,v) => setForm(f=>({...f,[k]:v}));
  const valid = form.email.includes("@") && form.password.length>=6 && form.role;

  return (
    <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}>
        <Bolt size={28}/><Wordmark h={17}/>
      </div>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 1 of 3</div>
        <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", lineHeight:1.15 }}>Create your account</div>
        <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:6 }}>Free to start · No credit card needed</div>
      </div>

      {/* Email */}
      <div style={{ marginBottom:13 }}>
        <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>Email</label>
        <div style={{ position:"relative" }}>
          <input type="email" value={form.email} onChange={e=>upd("email",e.target.value)}
            onFocus={()=>setFocusedField("email")} onBlur={()=>setFocusedField(null)}
            placeholder="you@example.com"
            style={{ ...INP, border:`1px solid ${focusedField==="email"?"rgba(123,47,255,0.5)":C.border}`, paddingLeft:44 }}/>
          <div style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)" }}>
            <Ic n="mail" size={16} color={C.sub} sw={1.5}/>
          </div>
        </div>
      </div>

      {/* Password */}
      <div style={{ marginBottom:22 }}>
        <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>Password</label>
        <div style={{ position:"relative" }}>
          <input type={showPw?"text":"password"} value={form.password} onChange={e=>upd("password",e.target.value)}
            onFocus={()=>setFocusedField("pw")} onBlur={()=>setFocusedField(null)}
            placeholder="At least 6 characters"
            style={{ ...INP, border:`1px solid ${focusedField==="pw"?"rgba(123,47,255,0.5)":C.border}`, paddingLeft:44, paddingRight:48 }}/>
          <div style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)" }}>
            <Ic n="lock" size={16} color={C.sub} sw={1.5}/>
          </div>
          <button onClick={()=>setShowPw(!showPw)} style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0 }}>
            <Ic n={showPw?"eye-off":"eye"} size={16} color={C.sub} sw={1.5}/>
          </button>
        </div>
      </div>

      {/* Role */}
      <div style={{ marginBottom:8 }}>
        <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:10, display:"block" }}>I am a</label>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {ROLES.map(role=>{
            const sel=form.role===role.id;
            return (
              <button key={role.id} onClick={()=>upd("role",role.id)}
                style={{ background:sel?`linear-gradient(135deg,${role.color}1A,${role.color}08)`:"rgba(255,255,255,0.025)", border:`2px solid ${sel?role.color:"rgba(255,255,255,0.07)"}`, borderRadius:14, padding:"13px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:12, textAlign:"left", transition:"all .18s" }}>
                <div style={{ width:40, height:40, borderRadius:10, background:sel?`${role.color}28`:"rgba(255,255,255,0.06)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all .18s" }}>
                  <Ic n={role.icon} size={18} color={sel?role.color:"#5A6480"} sw={1.5}/>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:800, color:sel?C.text:"#B0B8D0", fontFamily:"'Barlow Condensed',sans-serif" }}>{role.label}</div>
                  <div style={{ fontSize:11, color:sel?role.color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:2 }}>{role.sub}</div>
                </div>
                {sel && <Ic n="check" size={16} color={role.color} sw={2.5}/>}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
        <button onClick={()=>{ if(valid){ setData(d=>({...d,...form})); onNext(); }}} disabled={!valid}
          style={{ background:valid?"linear-gradient(135deg,#7B2FFF,#FF4D00)":"rgba(255,255,255,0.06)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:valid?"#fff":"#3A4060", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:valid?"pointer":"default", width:"100%", transition:"all .2s" }}>
          Continue →
        </button>
        <p style={{ fontSize:11, color:"#2A3050", textAlign:"center", fontFamily:"'Barlow',sans-serif", marginTop:10 }}>
          Already have an account? <span style={{ color:"#A78BFF", cursor:"pointer" }}>Sign in</span>
        </p>
      </div>
    </div>
  );
};

// ─── ATHLETE SEARCH DROPDOWN ──────────────────────────────────────────────────
const AthleteSearch = ({ roleColor, placeholder, onAdd, added }) => {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [focused, setFocused] = useState(false);
  useEffect(()=>{ setResults(q.length>=2?searchAthletes(q):[]); },[q]);
  return (
    <div style={{ position:"relative" }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, background:focused?"rgba(255,255,255,0.06)":C.surface, border:`1px solid ${focused?`${roleColor}55`:C.border}`, borderRadius:14, padding:"13px 16px", transition:"all .15s" }}>
        <Ic n="search" size={15} color={C.sub} sw={1.5}/>
        <input value={q} onChange={e=>setQ(e.target.value)}
          onFocus={()=>setFocused(true)} onBlur={()=>setTimeout(()=>setFocused(false),150)}
          placeholder={placeholder}
          style={{ background:"none", border:"none", flex:1, fontSize:14, color:C.text, fontFamily:"'Barlow',sans-serif", outline:"none" }}/>
        {q&&<button onClick={()=>{setQ("");setResults([]);}} style={{ background:"none",border:"none",cursor:"pointer",padding:0,display:"flex" }}><Ic n="x" size={13} color={C.sub} sw={2}/></button>}
      </div>
      {results.length>0&&focused&&(
        <div style={{ position:"absolute", top:"100%", left:0, right:0, background:"#111620", border:`1px solid ${C.border}`, borderTop:"none", borderRadius:"0 0 14px 14px", zIndex:20, overflow:"hidden" }}>
          {results.filter(a=>!added.find(x=>x.handle===a.handle)).map(a=>(
            <div key={a.handle} onMouseDown={()=>{ onAdd(a); setQ(""); setResults([]); }}
              style={{ padding:"12px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:12, borderBottom:`1px solid rgba(255,255,255,0.04)` }}>
              <div style={{ width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}55,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0 }}>{a.avatar}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{a.name}</div>
                <div style={{ fontSize:10, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:1 }}>{a.sport} · {a.followers}</div>
              </div>
              <div style={{ width:28,height:28,borderRadius:7,background:`${roleColor}22`,border:`1px solid ${roleColor}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <Ic n="plus" size={14} color={roleColor} sw={2}/>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── SCREEN 3 — FIRST VALUE ──────────────────────────────────────────────────
const FirstValueScreen = ({ onNext, data, setData }) => {
  const role = ROLES.find(r=>r.id===data.role)||ROLES[0];
  const [added, setAdded] = useState([]);
  const [listName, setListName] = useState("");
  const [done, setDone] = useState(false);

  const addAthlete = (a) => { if(!added.find(x=>x.handle===a.handle)) setAdded(p=>[...p,a]); };
  const removeAthlete = (h) => setAdded(p=>p.filter(a=>a.handle!==h));

  const handleFinish = () => {
    setData(d=>({...d, athletes:added, listName}));
    setDone(true);
    setTimeout(()=>onNext(), 1100);
  };

  // ── Fan or Brand — no list needed, go straight through ──────────────────────
  if(data.role==="fan"||data.role==="brand") {
    const items = data.role==="fan"
      ? [{i:"zap",  c:C.purple, t:"Full collab feed",          s:"Every brand partnership across every platform"},
         {i:"chart",c:C.cyan,   t:"Highlights & leaderboards", s:"Top athletes and brands this month"},
         {i:"search",c:C.orange,t:"Search any roster",          s:"Browse teams and athlete profiles"}]
      : [{i:"chart",c:C.orange, t:"Campaign analytics",         s:"Track performance across all platforms"},
         {i:"tag",  c:C.purple, t:"Brand compare",              s:"Head-to-head campaign benchmarking"},
         {i:"search",c:C.cyan,  t:"Athlete discovery",          s:"Find athletes by sport, school, and metrics"}];
    return (
      <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}><Bolt size={28}/><Wordmark h={17}/></div>
        <div style={{ marginBottom:24 }}>
          <div style={{ fontSize:11, color:role.color, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 3 of 3</div>
          <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>You're all set.</div>
          <div style={{ fontSize:13, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:8, lineHeight:1.6 }}>
            {data.role==="fan"?"Scroll the feed, explore leaderboards, and discover athlete partnerships. Upgrade anytime for full analytics.":"Track your campaigns, compare brands, and discover new athlete partners."}
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:32 }}>
          {items.map(item=>(
            <div key={item.t} style={{ display:"flex", gap:12, padding:"13px 16px", background:C.surface, border:`1px solid ${C.border}`, borderRadius:13, alignItems:"flex-start" }}>
              <div style={{ width:36,height:36,borderRadius:9,background:`${item.c}18`,border:`1px solid ${item.c}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <Ic n={item.i} size={16} color={item.c} sw={1.5}/>
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{item.t}</div>
                <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:2 }}>{item.s}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
          <button onClick={onNext} style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:"pointer", width:"100%" }}>
            {data.role==="fan"?"Open the Feed →":"Explore the Platform →"}
          </button>
        </div>
      </div>
    );
  }

  // ── Athlete — search for your own profile ────────────────────────────────────
  if(data.role==="athlete") {
    return (
      <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}><Bolt size={28}/><Wordmark h={17}/></div>
        <div style={{ marginBottom:22 }}>
          <div style={{ fontSize:11, color:role.color, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 3 of 3</div>
          <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>Find your profile</div>
          <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:6 }}>Your collab data may already be on Sync. Search your name to find it.</div>
        </div>
        <AthleteSearch roleColor={role.color} placeholder="Search your name or @handle..." onAdd={a=>setAdded([a])} added={added}/>
        {added.length>0&&(
          <div style={{ background:`linear-gradient(135deg,rgba(255,184,0,0.08),rgba(255,184,0,0.04))`, border:"1px solid rgba(255,184,0,0.25)", borderRadius:14, padding:"16px", marginTop:14 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
              <div style={{ width:48,height:48,borderRadius:"50%",background:`linear-gradient(135deg,${added[0].color}55,${added[0].color}22)`,border:`2px solid ${added[0].color}66`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif" }}>{added[0].avatar}</div>
              <div>
                <div style={{ fontSize:17, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{added[0].name}</div>
                <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:2 }}>{added[0].sport} · {added[0].followers} followers</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {[{l:"Total Collabs",v:added[0].collabs},{l:"Followers",v:added[0].followers}].map(s=>(
                <div key={s.l} style={{ background:"rgba(0,0,0,0.3)", borderRadius:8, padding:"9px", textAlign:"center" }}>
                  <div style={{ fontSize:15, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{s.v}</div>
                  <div style={{ fontSize:8, color:C.sub, fontFamily:"'Barlow',sans-serif", textTransform:"uppercase", letterSpacing:.5, marginTop:2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div style={{ fontSize:11, color:C.sub, fontFamily:"'Barlow',sans-serif", textAlign:"center", padding:"14px 0" }}>
          Don't see your profile? <span style={{ color:"#A78BFF", cursor:"pointer" }}>Add your handles manually →</span>
        </div>
        <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
          <button onClick={()=>{ setData(d=>({...d,athletes:added})); onNext(); }}
            style={{ background:added.length>0?"linear-gradient(135deg,#FFB800,#FF4D00)":"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:"pointer", width:"100%" }}>
            {added.length>0?"Claim My Profile →":"Skip for Now →"}
          </button>
        </div>
      </div>
    );
  }

  // ── Agent or School — name a list, search athletes ────────────────────────────
  const isAgent = data.role==="agent";
  const listLabel = role.listLabel||"List";

  return (
    <div style={{ padding:"28px 22px 120px", background:C.bg, minHeight:"100vh" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}><Bolt size={28}/><Wordmark h={17}/></div>
      {done ? (
        <div style={{ textAlign:"center", paddingTop:48 }}>
          <style>{`@keyframes pop{0%{transform:scale(0);opacity:0}60%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}`}</style>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:16, animation:"pop 0.5s cubic-bezier(0.34,1.56,0.64,1)" }}>
            <Ic n="check" size={60} color={C.green} sw={1.2}/>
          </div>
          <div style={{ fontSize:22, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", marginBottom:8 }}>{listLabel} created</div>
          <div style={{ fontSize:13, color:C.sub, fontFamily:"'Barlow',sans-serif" }}>Taking you to your dashboard...</div>
        </div>
      ) : (
        <>
          <div style={{ marginBottom:22 }}>
            <div style={{ fontSize:11, color:role.color, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Step 3 of 3</div>
            <div style={{ fontSize:27, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", lineHeight:1.15 }}>
              {isAgent?"Build your first client list":"Add athletes to your roster"}
            </div>
            <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:6, lineHeight:1.5 }}>
              {isAgent
                ?"Search athletes you represent. Pull collaboration reports for your whole list at once."
                :"Search your athletes by name. Build groups by sport or pull your full roster together."}
            </div>
          </div>

          {/* List name */}
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>{listLabel} Name</label>
            <input value={listName} onChange={e=>setListName(e.target.value)}
              placeholder={isAgent?"e.g. Motorsports Clients, NIL Roster Q3...":"e.g. Alabama Football, All Sports 2026..."}
              style={{ ...INP, border:`1px solid ${C.border}` }}/>
          </div>

          {/* Athlete search */}
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", marginBottom:7, display:"block" }}>Search Athletes</label>
            <AthleteSearch roleColor={role.color} placeholder="Search by name, handle, or sport..." onAdd={addAthlete} added={added}/>
          </div>

          {/* Added athletes */}
          {added.length>0&&(
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.sub, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1, textTransform:"uppercase", marginBottom:10 }}>
                {added.length} athlete{added.length!==1?"s":""} added
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                {added.map(a=>(
                  <div key={a.handle} style={{ background:C.surface, border:`1px solid ${a.color}25`, borderRadius:12, padding:"11px 14px", display:"flex", alignItems:"center", gap:11 }}>
                    <div style={{ width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}55,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0 }}>{a.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:"'Barlow Condensed',sans-serif" }}>{a.name}</div>
                      <div style={{ fontSize:10, color:C.sub, fontFamily:"'Barlow',sans-serif", marginTop:1 }}>{a.sport} · {a.collabs} collabs tracked</div>
                    </div>
                    <button onClick={()=>removeAthlete(a.handle)} style={{ background:"none",border:"none",cursor:"pointer",padding:0 }}>
                      <Ic n="x" size={13} color="#3A4060" sw={2}/>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {added.length===0&&(
            <div style={{ background:`${role.color}08`, border:`1px solid ${role.color}18`, borderRadius:12, padding:"14px 16px", textAlign:"center" }}>
              <div style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif", lineHeight:1.5 }}>
                Try searching "Travis", "Livvy", "Bryce" or any athlete name.
              </div>
            </div>
          )}

          <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"16px 22px 32px", background:`linear-gradient(0deg,${C.bg} 60%,transparent)`, zIndex:10 }}>
            <button onClick={added.length>0?handleFinish:onNext}
              style={{ background:`linear-gradient(135deg,${role.color},${role.color}99)`, border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2, textTransform:"uppercase", cursor:"pointer", width:"100%", marginBottom:added.length===0?8:0 }}>
              {added.length>0?`Create ${listLabel} with ${added.length} athlete${added.length!==1?"s":""} →`:`Skip — Add Athletes Later →`}
            </button>
            {added.length===0&&<p style={{ fontSize:11, color:"#2A3050", textAlign:"center", fontFamily:"'Barlow',sans-serif" }}>You can build your list anytime from your dashboard</p>}
          </div>
        </>
      )}
    </div>
  );
};

// ─── SCREEN 4 — WELCOME ───────────────────────────────────────────────────────
const Welcome = ({ data, onEnter }) => {
  const role = ROLES.find(r=>r.id===data.role)||ROLES[0];
  const hasList = data.athletes?.length>0;
  const dest = {
    fan:     { h:"Your feed is ready.",        s:"Scroll through the latest athlete brand collabs across every platform.",                              cta:"Open the Feed →" },
    brand:   { h:"Intelligence unlocked.",     s:"Compare brands, track campaigns, and benchmark the competition.",                                     cta:"Go to Brands →" },
    agent:   { h:`${hasList?"Client list live.":"Dashboard ready."}`, s:hasList?`${data.athletes.length} athletes added. Pull your first report now.`:"Add athletes to your roster anytime from your dashboard.", cta:"View My Dashboard →" },
    school:  { h:`${hasList?"Roster ready.":"Dashboard ready."}`,    s:hasList?`${data.athletes.length} athletes added. Monitor NIL activity in real time.`:"Add athletes from your dashboard anytime.",           cta:"View My Dashboard →" },
    athlete: { h:"Profile claimed.",           s:"See your full collab history, impressions, and how you rank in your sport.",                          cta:"View My Profile →" },
  }[data.role]||{ h:"Welcome to Sync.", s:"", cta:"Get Started →" };

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"100vh", padding:"40px 28px", background:C.bg, backgroundImage:`radial-gradient(ellipse at 50% 40%,${role.color}18 0%,transparent 55%)`, textAlign:"center" }}>
      <style>{`@keyframes pop{0%{transform:scale(0);opacity:0}60%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ width:72, height:72, borderRadius:18, background:`${role.color}22`, border:`2px solid ${role.color}44`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20, animation:"pop .6s cubic-bezier(0.34,1.56,0.64,1) .1s both" }}>
        <Ic n={role.icon} size={32} color={role.color} sw={1.2}/>
      </div>

      <div style={{ marginBottom:14, animation:"fadeUp .5s ease .25s both" }}><Bolt size={34}/></div>
      <div style={{ fontSize:28, fontWeight:900, color:C.text, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:.5, marginBottom:10, lineHeight:1.2, animation:"fadeUp .5s ease .3s both" }}>{dest.h}</div>
      <div style={{ fontSize:13, color:C.sub, fontFamily:"'Barlow',sans-serif", lineHeight:1.7, marginBottom:28, maxWidth:300, animation:"fadeUp .5s ease .35s both" }}>{dest.s}</div>

      {/* Summary card */}
      <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"14px 20px", marginBottom:28, textAlign:"left", width:"100%", maxWidth:340, animation:"fadeUp .5s ease .4s both" }}>
        {[
          { l:"Account", v:data.email },
          { l:"Role",    v:role.label, c:role.color },
          ...(hasList&&(data.role==="agent"||data.role==="school")?[{ l:role.listLabel||"List", v:`${data.athletes.length} athlete${data.athletes.length!==1?"s":""}`, c:role.color }]:[]),
          ...(data.listName?[{ l:"List Name", v:data.listName, c:role.color }]:[]),
        ].map(item=>(
          <div key={item.l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
            <span style={{ fontSize:12, color:C.sub, fontFamily:"'Barlow',sans-serif" }}>{item.l}</span>
            <span style={{ fontSize:12, fontWeight:700, color:item.c||C.text, fontFamily:"'Barlow Condensed',sans-serif", maxWidth:200, textAlign:"right", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.v}</span>
          </div>
        ))}
      </div>

      <button onClick={onEnter} style={{ background:"linear-gradient(135deg,#7B2FFF,#FF4D00)", border:"none", borderRadius:14, padding:"16px 0", fontSize:14, fontWeight:800, color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.4, textTransform:"uppercase", cursor:"pointer", width:"100%", maxWidth:340, animation:"fadeUp .5s ease .5s both" }}>
        {dest.cta}
      </button>
    </div>
  );
};



// ─── BOLT EMBLEM ──────────────────────────────────────────────────────────────
const Bolt = ({ size=32 }) => {
  const r=size*.20,p=size*.16,bh=size*.125,br=bh/2,g=(size-p*2-bh*3)/2,w=size-p*2;
  const y1=p,y2=y1+g+bh,y3=y2+g+bh,sc=v=>(v/80)*size;
  const bolt=`${sc(47)},${sc(10)} ${sc(29)},${sc(43)} ${sc(42)},${sc(43)} ${sc(33)},${sc(70)} ${sc(57)},${sc(33)} ${sc(44)},${sc(33)}`;
  const id=`b${size}`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2={size} y2={size} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7B2FFF"/><stop offset="100%" stopColor="#FF4D00"/>
      </linearGradient></defs>
      <rect width={size} height={size} rx={r} fill={`url(#${id})`}/>
      {[y1,y2,y3].map((y,i)=><rect key={i} x={p} y={y} width={w} height={bh} rx={br} fill="white"/>)}
      <polygon points={bolt} fill={`url(#${id})`}/>
    </svg>
  );
};

// ─── WORDMARK ─────────────────────────────────────────────────────────────────
const Wordmark = ({ h=22 }) => {
  const fs=h*.82,tw=fs*2.95,barH=Math.max(3,h*.16),barY=h-barH,dotR=barH,dotX=tw+dotR+2;
  const id=`wm${h}`;
  return (
    <svg width={dotX+dotR+2} height={h+dotR+4} viewBox={`0 0 ${dotX+dotR+2} ${h+dotR+4}`} fill="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2={tw} y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7B2FFF"/><stop offset="100%" stopColor="#FF4D00"/>
      </linearGradient></defs>
      <text x="0" y={h-barH-3} fontFamily="'Arial Black',Arial,sans-serif" fontWeight="900" fontSize={fs} fill="white" letterSpacing="-0.5">SYNC</text>
      <rect x="0" y={barY} width={tw} height={barH} rx={barH/2} fill={`url(#${id})`}/>
      <circle cx={dotX} cy={barY+barH/2} r={dotR} fill="#FF4D00"/>
    </svg>
  );
};

// ─── ICON ─────────────────────────────────────────────────────────────────────
const Ic = ({ n, size=18, color="white", sw=1.5 }) => {
  const s={width:size,height:size,display:"inline-block",verticalAlign:"middle",flexShrink:0};
  const p={stroke:color,strokeWidth:sw,fill:"none",strokeLinecap:"round",strokeLinejoin:"round"};
  switch(n){
    case "feed":     return <svg viewBox="0 0 24 24" style={s}><rect x="3" y="3" width="7" height="7" rx="1" {...p}/><rect x="14" y="3" width="7" height="7" rx="1" {...p}/><rect x="3" y="14" width="7" height="7" rx="1" {...p}/><rect x="14" y="14" width="7" height="7" rx="1" {...p}/></svg>;
    case "chart":    return <svg viewBox="0 0 24 24" style={s}><polyline points="22,12 18,12 15,21 9,3 6,12 2,12" {...p}/></svg>;
    case "search":   return <svg viewBox="0 0 24 24" style={s}><circle cx="11" cy="11" r="7" {...p}/><line x1="16.5" y1="16.5" x2="22" y2="22" {...p}/></svg>;
    case "tag":      return <svg viewBox="0 0 24 24" style={s}><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" {...p}/><circle cx="7" cy="7" r="1.5" fill={color} stroke="none"/></svg>;
    case "heart":    return <svg viewBox="0 0 24 24" style={s}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" {...p}/></svg>;
    case "chat":     return <svg viewBox="0 0 24 24" style={s}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" {...p}/></svg>;
    case "share":    return <svg viewBox="0 0 24 24" style={s}><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" {...p}/><polyline points="16,6 12,2 8,6" {...p}/><line x1="12" y1="2" x2="12" y2="15" {...p}/></svg>;
    case "bookmark": return <svg viewBox="0 0 24 24" style={s}><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" {...p}/></svg>;
    case "lock":     return <svg viewBox="0 0 24 24" style={s}><rect x="3" y="11" width="18" height="11" rx="2" {...p}/><path d="M7 11V7a5 5 0 0110 0v4" {...p}/></svg>;
    case "fire":     return <svg viewBox="0 0 24 24" style={s}><path d="M12 22c4.97 0 9-4.03 9-9-2 1-4 1-6-1 0 3-2 5-3 5 0-3-2-5-2-8C7 11 3 15 3 19c0 1.66.67 3.16 1.76 4.24" {...p}/></svg>;
    case "shield":   return <svg viewBox="0 0 24 24" style={s}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" {...p}/></svg>;
    case "eye":      return <svg viewBox="0 0 24 24" style={s}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" {...p}/><circle cx="12" cy="12" r="3" {...p}/></svg>;
    case "zap":      return <svg viewBox="0 0 24 24" style={s}><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2" {...p}/></svg>;
    case "up":       return <svg viewBox="0 0 24 24" style={s}><polyline points="23,6 13.5,15.5 8.5,10.5 1,18" {...p}/><polyline points="17,6 23,6 23,12" {...p}/></svg>;
    case "check":    return <svg viewBox="0 0 24 24" style={s}><polyline points="20,6 9,17 4,12" {...p}/></svg>;
    case "arrow":    return <svg viewBox="0 0 24 24" style={s}><line x1="5" y1="12" x2="19" y2="12" {...p}/><polyline points="12,5 19,12 12,19" {...p}/></svg>;
    case "x":        return <svg viewBox="0 0 24 24" style={s}><line x1="18" y1="6" x2="6" y2="18" {...p}/><line x1="6" y1="6" x2="18" y2="18" {...p}/></svg>;
    case "more":     return <svg viewBox="0 0 24 24" style={s}><circle cx="5" cy="12" r="1" fill={color} stroke="none"/><circle cx="12" cy="12" r="1" fill={color} stroke="none"/><circle cx="19" cy="12" r="1" fill={color} stroke="none"/></svg>;
    case "mail":     return <svg viewBox="0 0 24 24" style={s}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" {...p}/><polyline points="22,6 12,13 2,6" {...p}/></svg>;
    case "user":     return <svg viewBox="0 0 24 24" style={s}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" {...p}/><circle cx="12" cy="7" r="4" {...p}/></svg>;
    case "link":     return <svg viewBox="0 0 24 24" style={s}><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" {...p}/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" {...p}/></svg>;
    case "pin":        return <svg viewBox="0 0 24 24" style={s}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" {...p}/><circle cx="12" cy="10" r="3" {...p}/></svg>;
    case "map":        return <svg viewBox="0 0 24 24" style={s}><polygon points="1,6 1,22 8,18 16,22 23,18 23,2 16,6 8,2 1,6" {...p}/><line x1="8" y1="2" x2="8" y2="18" {...p}/><line x1="16" y1="6" x2="16" y2="22" {...p}/></svg>;
    case "dollar":     return <svg viewBox="0 0 24 24" style={s}><line x1="12" y1="1" x2="12" y2="23" {...p}/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" {...p}/></svg>;
    case "phone":      return <svg viewBox="0 0 24 24" style={s}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012 .99h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z" {...p}/></svg>;
    case "star":       return <svg viewBox="0 0 24 24" style={s}><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" {...p}/></svg>;
    case "chevron-r":  return <svg viewBox="0 0 24 24" style={s}><polyline points="9,18 15,12 9,6" {...p}/></svg>;
    case "settings":   return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="3" {...p}/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" {...p}/></svg>;
    case "logout":     return <svg viewBox="0 0 24 24" style={s}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" {...p}/><polyline points="16,17 21,12 16,7" {...p}/><line x1="21" y1="12" x2="9" y2="12" {...p}/></svg>;
    case "crown":      return <svg viewBox="0 0 24 24" style={s}><path d="M2 20h20M4 20l2-8 6 4 4-10 4 10 6-4 2 8" {...p}/></svg>;
    case "award":      return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="8" r="6" {...p}/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" {...p}/></svg>;
    case "clipboard":  return <svg viewBox="0 0 24 24" style={s}><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" {...p}/><rect x="8" y="2" width="8" height="4" rx="1" ry="1" {...p}/></svg>;
    case "bar-up":     return <svg viewBox="0 0 24 24" style={s}><line x1="18" y1="20" x2="18" y2="10" {...p}/><line x1="12" y1="20" x2="12" y2="4" {...p}/><line x1="6" y1="20" x2="6" y2="14" {...p}/><polyline points="2,8 6,4 10,8" {...p}/></svg>;
    default:           return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="10" {...p}/></svg>;
  }
};

// ─── REAL DATA ────────────────────────────────────────────────────────────────
const POSTS = [
  {
    id:1,
    athlete:"Travis Pastrana", handle:"@travispastrana", sport:"Motorsports", avatar:"TP", avatarColor:"#FF6600",
    brand:"Black Rifle Coffee", brandLogo:"B", brandColor:"#1a1a1a",
    platform:"instagram",
    caption:"The crossover we've all been waiting for ☕🏍️ @blackriflecoffee built for the ones who actually push limits. #ad #BRCC",
    timeAgo:"12d", likes:"5.1K", comments:"28", impressions:"165K", engRate:"3.25%",
    grad:["#0a0500","#1a0a00"],
    tag:"TOP PERFORMER", tagColor:"#FF4D00",
    img:"data:image/png;base64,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",
    postUrl:"https://www.instagram.com/p/DYR5HLKvLJT"
  },
  {
    id:2,
    athlete:"Livvy Dunne", handle:"@livvy", sport:"Gymnastics · LSU", avatar:"LD", avatarColor:"#7B2FFF",
    brand:"Fanatics Sportsbook", brandLogo:"F", brandColor:"#E03A3E",
    platform:"tiktok",
    caption:"I know ball 🏀 @FanaticsSportsbook @Fanatics #basketball #ad — March Madness picks are locked in",
    timeAgo:"2mo", likes:"3.3K", comments:"82", impressions:"420.4K", engRate:"2.84%",
    grad:["#0a001a","#1a0030"],
    tag:"VIRAL", tagColor:"#7B2FFF",
    img:"data:image/png;base64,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",
    postUrl:"https://www.tiktok.com/@livvy/video/7622408743975914766"
  },
  {
    id:3,
    athlete:"Oliver Solberg", handle:"@oliversolberg01", sport:"Rally · WRC", avatar:"OS", avatarColor:"#00AA00",
    brand:"Monster Energy", brandLogo:"M", brandColor:"#00D100",
    platform:"instagram",
    caption:"Ready to race 🖤 @monsterenergy #MonsterEnergy #ad",
    timeAgo:"2mo", likes:"7.9K", comments:"24", impressions:"19.2M", engRate:"7.40%",
    grad:["#001200","#003300"],
    tag:null,
    img:"data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAJUAcEDASIAAhEBAxEB/8QAHQAAAAcBAQEAAAAAAAAAAAAAAAECAwQFBgcICf/EAFIQAAIBAwMCAwUFBQQFCQYFBQECAwAEEQUSIQYxE0FRByJhcYEUMpGhsRUjQsHRCFJi8BYkM3LhQ1Njc4KDkpOiJTREssLxFyY1RVWjVGWz0v/EABsBAQEBAQEBAQEAAAAAAAAAAAABAgMEBQYH/8QAMhEAAgIBBAECBAQFBQEAAAAAAAECEQMEEiExQRNRFCIyYQVxkaEGM0JSUyOBsdHhJP/aAAwDAQACEQMRAD8A9I4owMGhShVKEDRjmixR9qEBRUM0DVAZpJo80RqAAo6C0rvQBDtQ86PFEaoD86MY9aRRigFMR60nzpJpVAA5oqOgTQB0VHRUAKGKAo6gCxSgBihQqgIChR0WKgCxQxQxR4qgFCgaFAKRyo4NGzI5y6c+o4NIxQ+dSgJaBGPuv9GpqS3lU52nHqOf0p+lI5XsTSgQSrYzjj1FJBOeastysf3iAn186RJawv8AdcqfiKlFIW6hup6SylUZX3h8OajOrr3Xt3xzQg4DRgio/iCleIKAe3Ue6mDIKIv6GgJG740W6o/iY86HiD1oCSHoM9RfE+NEZPjQEjfSTIDTBf40kv8AGgJG+jElRRJRhuaA597Tnz1AnPaBayvcVovaKxbqI/CJRWd5rlLs6LoQ6jHNef8AUhu1S7b1mb9TXfp8hCfhXBLn3r2Y+sjfrSJJGc6tG21iHqT/ACrNjkVputsqluvkcms0OK7x6Ob4BihR0KpLPqLRg0mjFZNiqTQzii86pAx3oGh2FEBQBYowKM0AMUAYowaLvRkDtQBigRSQaMmgB50KTRigBigKFCgDxRYpQoedAEKFGaKgBReVHQoAChRZoUAZ+FCizzR0AM+VCgO9HigBxQzRUAKAM0KGKGM0AVCj20MVACjoqOqA0cg8E0+GjkGJEBPrio5oAnuKlAOWxglHuHB/Gok+mTLzGQR8P8/1qwSRSMOOfWlGUjhGx8+agKCaCeMndGTjvimd+D51eP4kx2zW258+66NhcfHJzRz2tq5w42n1HIoChMlF4lWM+kbuYXz8v6H+tV89ncw53JkfChQjJRbs01yDggilA0IObqLdRZ4oAc0KGDTqA0hEp9F7UIcw9oJ//M0vwRR+VUBJq869IPU9z8Ao/KqIHmuT7Oi6EXJAhcn+6f0rgrc3Eh/xE/nXeL8/6pMfSNv0NcJjwSfiaRJIznW3Jg+A/rWbA4zWm67AE1uo/uD9WrNDBrtHo5MPPwoUOKFaIfUGhRnijHaobYk9qApWM0RFACgKFDyoAUeARQ8qMdqALtQPFHigRQCRShzRdqOgAfhQAoZ4oUAXGaOhRgUAQ4oUfFFQB0BQoUAPOgaHnQoAsUeOaNRSgKARt4oAUvFACgEUMcUrjNAigEgUdGKBoACiNHRNQBUZFCjyaAKh3oEUXlQB4oAYpEs0MKb5pUjQd2dgB+Jrkvte9ueg9FPb2mli31u9mBZhFcDw4QDj3iM8n0qWDrvnSs15/wDZ7/aV0bVr+S06qtIdHXbmK4idnRjn7pBGR867HpPWHS2qxo+n9QabOHHAW4UH8Cc1LLRfbzjGaLHFJVgwyCDn0pxeRVIIUHdyTT4bIwyhh6EU2aCmgCltbSYYZNp+FQrjRlOTA+fkf5H+tTnzQUkc5pQKOaxuIjgrmmvDIPvAg/EVpBMcENgj4ikmG1nyNjKT5qOPw7VAUCCn4iNxXzGM1YT6YFBZGUj4cH/P4VXENHOwOcEDBoDk/Xbj/Se9P+ID8hVEhzzVr1kxfqO+P/SmqmMYrg+zouhrVTt0y6Oe0LH8jXDYea7brzbNFvW9IH/SuJQZrUTJmut2zeQr/gH86zxq/wCtj/r0fbtj8h/Ws+PvV3j0c2DB9KFKxQqg+oRoxSvDYHOB+NGIyPSsmhOKGKWYzjjFBY2x2H40AgigBmnDG3niiMbA+X40AnzoHil+E/fA/GgI2POB+NLAnyoECjMTGjWJh6UA2RQHenBEx7mj8FvhQDePSi7GnFjbOOKDwt34oBvzpa0PDOOQPxpQQeRxVAhhRDvTxX3fWiERA5oBsigKd8I/Ch4Z5oBvFFinvDYDsKAib0oBsZo6V4R7YpQjb0oBs0VOmJjQMRxQDXNAinBGfSh4bA9qAao8ZNOGJu+KCxt3oBs8cUk96dMbelF4Z9KAbFJmmihheaaRI40G5nZsBQPMmovUWp2OgaLdavqk629nbIXkc/oPUnsBXjX2z+1zWutryTT7Z5bDRkf3LVWwZcHvIR3Pw7Co2DvHXnt+6Q0B3tNL361drkHwDiIH/f8AP6ZrhfWn9o3rvUXeLTri20iE5AW1jDP9XbJ/DFcgvrpkBRHJbzbPb4Cq5BvOSaiRS41vqzqLW5jLqms6hdsf+euGf9TVQGYnJLH1JpyOMbxnBAp6aVnQRhQF+VUgwM8d6fQyKN0Urqw54NCGEk89qlRxhQTwOCOKjBqukPax7QOlti6d1DctAnAt7g+NHj0w2cfTFd49nX9puyu2itOr9M+ySNwbq1yyfMqeR9M15XAIO080s+4VZD7vmKlexqz6T6Jq+ma5p0eo6Tew3lrIMrJE2Qf6H4VIm8TaREwVvIkZrwN7L/aHr3Quri70m5JtHb9/ayHMco+XkfiK9r+znq/Tet+m4tZ0w4z7k0ROWifzU0T8MNeUXlkL0O5u5xIOAgAxjv8A5+lSc0YVscg0uOMtyQfwrRkTHEZDz2p99sabRxSvuLxioNzdQRk+JMi/M0At3OSc8Cq+9BMqnHlT4njliZ45Ede2VOaWqq4yankHEOpRv1y9b/pm/WqzG2rXXznWL1uMGd//AJjVZKAa4Ps6IqeqDt6f1A+lu/6VxmDiuwdYNs6b1A/9Awrj8Y5HNaiRmV61wdQUen9FqixyDV51mc3yYPkf5f0qkHau66OTBmhRUKpD6m0MZFV32hh3mH4ileO2P9sPxFYs6E/BHFGg8qgC4PnKPxFLE57+KPxFLBNwcUBUL7QR/wAqOfiKCzn/AJ0fiKWgTqGPWogmyM+KPxFD7Rn/AJUfiKAl4+FHg1FFxngSj8RSvHA58QfjQD+OKNcnjzqP4w7iZP8AxCi8Zc7hKp/7VOASHUkZHcUEO5fl3pozKDkSrg/GkePGj7zIu1uCcinBB8jFFimjcxJ9+VB8zSfttt5TJ/4hVsElRk0oc8+VR1njcZjlQ/JhQEy4B8RdvlzQEketDFMeMB3kH40DKDyJB+NASKFMCXI++MfOh4gPZx+NAP0KYMoHG8fjRiTHdhUA/mhTIcHswoCQDjcKoHgKPFMmTyBoCXHmKAdxQpnxCOSaG/POaAepJprxQf4qZu7yO2tpLiV9scSF3PooGSagPMP9sDreW51mPpC0mItbFRNdgHhpWGVB+QI/GvOFxKVTduO9hz8KvOt9Zm6i6mv9WuGJkvLh7hwf4dzE4+nb6VnJ8k5Pc9qhSG5G7jmnFRgM44pxIctmn0CqcnvWrIMrFI2cdzUhLNtvPf1prxwp/nilC7lIOxWIqAkxwEcCjC7ATjsc1HS6uVGAgwRjmlJNIyH3PlQoTEMpzzjODTecjHlSzHIpJ29/jTZDBlBUgGhKHIyPWuqf2eOvpujOubdZZmGlX7LBdoTxg8B/mD+Wa5Uxwg44pcTshDZIx25rLRqLpn03BVlDKQVYZBB7ilA4rnX9n7qwdUezDS7uWTxLi3T7NPzyHTjn5jBrfPIP72K0naI1ToRfTMFEafeb0pmLTLdFM92A574alGe2tlN1dzJGvZNxxn5VDu9e0xn2yvKf7qIu7P4VGyCnZGLNHEkceeNq4zUmNGFsJewJxzQ0yaCeMyfZJoI/4fFABP0Boale2uUhjuId4PvRhxuHzFEGcH1ebOo3JJ7yufzNQJJuMZqDf6gGu5iTzvb9ahS34z96uD7Oq4GutZf/AMuXwyDmPH5iuVr2redXXe/Q7kBu4A/MVgEPFbj0ZkZTq/Jv0+KEj/xEfyqmVfI1cdVAftBDnvHn/wBbVVYAHNd10cxPhj1oUrIoVQb5dS1xv/3G+P8A3zf1p5NQ10jnUL7/AM9v61SXVpq1s+Y5vGX8/wAKRFqbxHbdwspHnyK8h3v3NEmoa6OBf33/AJzf1p5dS17H/v8AfD/vm/rVRb31pNgK2PrUtZIsd8j51Ck/9oa42M398fT9+39adW/1wDm+vR852/rVTI6ZBUlQPiaae7VTgF2+pqFLz9oa4eBf3o+Uzf1pUWoaz2F9e9/+eb+tZ03U5PusUHzJo/tcyDLTY+JOKA1K6hrY7X19/wCc39aei1TWgOby8PwM7f1rHrqkxOI3lkP+HOPxoxeak5yZfDHoCWNKF0bZdT1c9ru7z/1zf1qXBqurYw11dA/9c1YWG/vF90zSH4kkVIW8uTz48n0Y1lxZpSN7Fq2p5wLm4b/vW/rUyLVtSYbTLckD/pWx+tc7juZv+flz/vmlfbbgHi5mH/bNYeN+5pTOkjUb4kMZbjP/AFrH+dPHV79k2vPPj4Oa5mL28CkrcTn5yH+tNLqF7kg3Mw/7w1FjfuV5I+x0+HUbkNlJrgEf9K39aU+p35AUS3OB2/et/WuYSX2obf3V5KreWWJ/nVdc9QarC+yS4ljYA87iQfzqrC/cPKl4Ou/tDUj2uLwfKZv60h9R1X+G6vvpM39a5RB1JqjspW+kwODhzyfxqXHrutbvdunceniEH9avpNeTPqJ+Dosmo6z2F5qAz/07/wBabGoa0BgX2o5/69/61hF1vU2I3Xk6H0djTy6xq+Mi8f5hz/WtJV5I3Zsm1TXwf/1HUf8Azn/rTbax1GP/ANx1IAcf7Z/61kxq+p93uZs+okNKGsX7HAv5/kXNaszRpjrXU/ddV1Mf9+/9aQ/UHVSsCNW1In/rm/rWYm1XVlQmO6lLY4y55puw6g1G5hy1xIrDhgHPBrVmXFmvTqPqzAP7W1Ef961OjqXq1jk6vqPP/StWXTVL4drqb/xmlHVNSyD9tnAH+M1N5NjZqv8ASbq3AU6vqWB2/etTOr9X9W2WltcjV9QDHhcyN3qii1XUT/8AGz/+M1F1W81m6jWNrqR41OeH5/MVd6GxkeX2jddqN37cv/xrT+zbqTqnqvU7my1nXL82C27eLHkr4ob3dufLvWTUlhtfUrmFvMPEv9K3HspgEV1eXFxdNcQjwlIwBxuye3wBrtp0smRRZ5tZOWHBKce0Qvap0NomldCHVtNsmt7mC4jjdjIW3qdw5z8QDXFnCjHHlyc16L/tAXpi9m8NupI+13ykDzCqpIFecX3EgNXozwjCdROWiyTy4Izn2x+BQwPGOO9B1AGR6V1P2YahokOm6LDedL6ZczyajKstw8ZdmhihMjZycZ5/Ks77Rm6f8HRm0vSX026uLZrm8TxS6kuxKgZAwAPh51445blto6rKnLaYPY3i5K7mPYVISF2P704z/CvlT8bIVJUZPrW59jmh2uq9RyXWoRg2lqgYlhxvP3c/gT9KubKsUHJnpw43lmooz79JapBof7UuYTDbucR5HLE9vlSOldLuJ5XPgeKsibF4yMn+ld81iC2s9PdRc21xb3IZ2hkbgDsPrxWa9lkunWLX1teQF1SdZIyQOeTkfAV8iWtySxNyPrx0cI5EkZWDoww2ZEkGSBlm29jx/Wqqw6QmvrCdyrRvECQQOGr0bdfskWUhKIg+9j1yaqi+lQ/atHggVpzENqr5liQPyr5+PV51zZ7smlwvijyzf2c1pcS288eHRiCfjUPdtOMfDFdQ9sGgLaSwiBDuZXkLAd+Mn9K5jcLsQV+k02X1YJn53UYvSnR2P+zv1L1Dpela1p+jToP3sMwikUkHduUkc/Ba6NN1h7S3b92LM8ZAwQSPlXM/7K22461v7RwMPpxPJ7lZoyP1r0LpvSbwa5LqVxcyvAwwluqAorcAtnufTHwJrp5OT4SOfP1h7QXl8W50iynnAwJJGc7R6KM4FJ6T9pXWd5reqacdL02yNhZS3TThCxJRNwXk+ddYn02ywNqbskchcj9RXMNO1rpbpn2h6xLrGo21kGVYwr5O4lFJGMf5zVMmIT2se0Xq5GksdM1uSGJxvaB2SMfD3R3+FWk3UfUwhGmwQmDWnmRI497M/juRiMk8ZUZZz/DwO/bruidVdI6jE0mkahZypE3JhTG1j8hwasraw06+t5tQhhiIgjkkWURYIYgk4OO58zVSt0OkeZ21VtxBfJB5Oe9EdSz/AB1lDckHvRfbD61HEWXmtXniWEibs5x+tZ9X8qKS6L5XOc00z45ogUHVI/1+IFlb9yDx5ZZjiqg4q06m41FT6wxnv6rn+dVfFdV0ZC5oUeD8KFWhZ0q4eEHJbPyqBdy27xlJERgfUVVmaV/4sfKk7lzgnc34mvGkelsbuLK3JLQMyN8O1Mxtfwzom8sjeY5xU1BK3CwkA/xNxVnZaVFKoa4uWOf4EG0fj3rVmaK/xUVcyyAfM0mG5WZitupkwcZzgVY6zZWVlZSSG3TYO2Tkk/OoC6N+78azuijP72D908VOClnDpU8ib5rhUH92Mc/iaS1hboSAu4+rHJqCl1q+ng/aIWkiH8a807DqttP3bYx8jRJl4JMcaJIAx4qdI9tHCSiAmoDYYbgwI9Qc1JgjgeAh2Yt86yzSIU8yvyoxSUl571JaF44XjWLjvuPpUAKysQea0YaLGBwe5xTxaP8AgUk/GqxZdhwSBSjePjCD61lopZEsVyx2imdyKclvxqvaWVvvyEZ8hS0hnbBSCQj+83H60FkxrlQcAFvlUPUpPHi2OqL6HHI+tSoLKeU4eURj0QZP4mn00+O2tg9xGHkVSS55zS6FNmZgE0bbF27e+fn/AParW1mI7g4pWlWeoTxyanc2gS3ZhG6rtABP3eM57edNalbTRKZLM7SDkg9sVq7MpUWAvGWBlXkk5Gal6a8F0ximXwm2+66cHP8AOssuqmOQRzwHOMlk8vjirG0u1YiSCQqR6jGKzKHBqM+S2nE8MhU7ZlHp7rf0o0lgbAf3T6OMVEF1IeZBn408kyuMcc+tZo1x4JYQqAY24/EVT3UjWWo+IQFSXuB/eqRp8SRQpCJpVlVfeIPc+Zx2p6WMOV8eGO4VTkHGCDWlwZfJJtmWRRzyfI0/sZRzzUWC6s5sgOFIOCGGOanxI45Vjt9O4rLNpjSsQakRyZHIopRGib5Fx8V/pTcah/8AZyBs+XnUIOOA4IZQR8RW49k8FstjqaT5jikdPeUZIIyeAeKxKIw4YGtN7Ptc0/T9Tn02+v7KzWVPEQ3JIDt2258q9GmnGGROTpHi/EMWTJp5Rxq2I/tK3DJomgREnDSSt6dlT+tcKc5OfjXUf7QfUdrql/pmmwTx3BtUaWSSNtwG/G1cjjO1QT865WrKxODgV6cslKbaOelg8eGMZdpHRemJ1suj1u196W1tby4RT2LymO1APyEhb5gVnuvHY6wlsMj7Naww8n0jH9ag2Ot3EGlz2CuvhyRiNfgPEWQ/moqPe3kl9dTXdzKZJ5Tlm45NeWGNqVsY8TjNyYdogjQZOciup+x++sbfpjWo7oN408ypHsGcAL3z8zXLIGyFGPmTXQvZoIE0i9WZZTI0/u7eRwF7/TPb4VM+JZY7We7BlliluiN9YW2u3M0UsJZbcYyobgD0FXI1jR7XT4LaBp1mwr3DfZzkkeQOe38yattTgD2MW2OXcUPDLwDnj8vXNZHULRInVpFbcPvnA/p6fKuD0WKcVFnZa3LGTkjTS9faIzxm4TUZYIlAMSRKN+B5kt5n8hULTfadpVjq1zqs+l6hdzzNwuUUKuOw5PwHyzWFKK0LTlG8NjhRjHnVbI6RyDdgKMEkn0qQ/DsCVJFl+IZ2zV9c+1O26iuGaHQTBugaFS9wDt3DGeFFc/uMkKpJzxmoxEkkpZbcKrMDwp4p+9bDgKck8V6seKGJVA82XLPK7mdr/shWZm641S6IOyDTTzjzMseP0Nes7UfugRXmn+yR4Vn0/wBVanM4SRPAXaf7ih2P0yR+Fei+nNUs9RsElgnR8gkjPI57VVJbqJKDqyVcwxv3Rc9+1ebvbB09DddY27mBC0kE0hOOSdwUH8Fr0nJ7wLBgQFPHnXPtZ6ZXWpJdUiDNd2r/AGVE3gIUwHJORnOXPn5VqTMIxv8AZ36Qtk0S/lu7yeFftXMcYX38DzYgn8K7Hr1za2vTF+kThUispdo58kNUvs80uXSrC4tJ4URjKXGGByMAf1qb19tj6H16TaPc0y5P/wDSapB0ytWuTwy8vPekmY4xmoTyHdiktLxWmZJ9rJun5PkakyNlardOfNyef4TUyR+Kj7BS9TkftXCjgQQj6+GuarcedWvU6gaw6nORFEO2P+SWq1gBgeVdF0QRzQpzYvxoVQaZ7NVB3ys+PIcA0/ZSwIQgQL6kCgikx4Peo7nwpAx8/hXjPRZcTC3EfB3N6mhFMWxgYx3qHC6vBvLdvKnrS42k9sH1qG7s13S2qRadK0kmjaNqniKBs1KzWdVx5qG7H5VS9U6hHd63Jcw6Rp2m7gFMFjCYosjzC5IB9cUqykG4NkY+dR9YkjimEm5GJ54OaBDqB5Lf3hjiqq9020mQmSNQ395eDQm1cBcA7j8Kgy3k0gOOFNEmiSaYx9kntiTbXBYf3Wohqk9sf3yFcea8ilp4krAKGkPw7f0qxtNFluQPFkiiU+R5Nab9zFX0RDqE068kkH1psuznBZm+C/8ACp2saRBZWxc3DsOBxxzUW1/aWmwlbVo5bdznb60SQbYcEMsrbUjC/Fjip6aXsTxLmU7fROKgQ6ggmAulaAk+Yq7E1hJb5M4YkeuajKqF20drEoNvEufUDJ/GlyvIwxtAFRU1G2tohHncB51En1ksMQofnUotosRK0fmKjX1z4gSJpMhj73P8I7/j2qplu7mZsFsZ8hzVr0f0rrHU+orBZxcyHarSHAAqOoq2Fb4Q1LexLwvPyqNNfSHICgD41surfZxedMyCK+u0kkxkiIdqzAtoIJlZUwy8ZPNSM4yVxNShKPDKU29686yxwb1bjlMj1qwtL2VYBFMiPkcgryK1mlTdKrp0s+s3GoC+iybZbYL4Z47Nnk/SsVeXMV9bGTwykrEncnHGeK3e4xVEl3AGY8ofTyqTaRyzrwinnyODWfguLvB5Uqvk/c1aWszbQ6uFOMkBv60a4EXybFenOko9MTU5uqNSj1pYCVs2sP3RfH3N2/kZ8/yqm3nG1l/CoRvZpY9jvvXsRSGuAskQjYRgk793Ix8Kyr8ldeB1DHb6j72PBnG0g+TVZRIF5hd4T/gPB+h4qtu4/tEJR+PMMncVP094WUJHMGYcEN3owiTPJdtDsZI5R6r7p/DtTCsoIEitEf8AEMfnUnxQj4IIxUiEhpAcqy+YqM0Rlup4WXbJuT0bkVktdRb7qu2juJhBHPMkckin7ikgZ/Dmtr1FBp9npT3kUbpOxCxpEcb3PAGO1NdC9JaFPNc6j1Ldg29q4ExP/KzEZKg+aqKkpKEd7N405S2lHrns/wBYh6m/Z+iLJew7/dkz91c8bj2BrQa10DoHTWiQz9QavMt7IBuggK98EkjIzj51cXPtEuphcWnSFo6sN2JWHAUHAZj3J+HxxXI9a/bd/NJqOqyzTszlTM+SCfQfCuOPJlyduj0ZYYYNuKu/0IN1cWwu8QEmEnjeBmtVpnTtjfWP2iK8bftB2onbP1pnpDpO311mLzCKFRy/A2/OuvdK+zaC00VruzvPtaqD70Z5PGTjyPbsazqtVsW2EuTWl0u57pR4OYS9KXUcaNbM0y7ecpgA/E5qx6Kl1ixvHtvsMk0ZBZk25IY8buK6D0c6alrcmn6ibW4towNoVSnu9u3z7/Gtp0sujW2oyQwWdrBGgyeSexwc5+deH43M04vk9nwWJNSRxLqjra/hVrFrOC3ZVKlwpLhs/EmqfRte1G8tGj/YkN9cjkv4BY4x8O1dA9v/AE3aNqkOpaeIo0uY9xVBhSQeSPyrIez3pvV9Wl+zxW154RfBkVDtHzPavTiyr0jz5ML9ThFNe9QXUFvLb/sq1tRvZVhmhyY92Scbux5+lTem4m1mNSbrbdRJiJY/dUE/3jiuo9T9H9G2dtBZ6leXU96pXcwcbk+GSOfqTWT6l9nMOn3KahpuoSx2l3ExjIbb4bAdjjy4rLzwapOmaWGSdtWitn6c6l0O5eQXEwYoTKjHcjpjBA8jwcfWs9f6WtpZzSwWcUiqp3kZaRGPkR5D41oNN6z6r07TRa3/AIeoWqDw4zNEG5HIycfDzrMaleXd1em9RFswWBYRJt5+OK643LyzlkUfCC6Y1bXdOnaXT/FaOVCkkSsQHX0bHcVsOifaL1BpevRWsRZRIGhMbZzudiSfnk/lSehtcGhazA8sNvPDIwLttUnB+PlXSOs7no1rqx1rSdMszfF/3yxwjcVPmQPMGuWTLy01+R1hj4TT/M7z08k6dPQtdzGa4aHdIx9cUxpBC2N6f711J+WB/Ksj0jd6pBOlwmqpqWlXkWBEiY+znHGMdh5EVqdLLfsqdvI3Vx//ALWH8q+jp8qnBV4PmajE4Td+RVvHcTS5gk2BT72GxnmqX2nJeW/s46mkeYkfs64P3/Lw2/rWg0M/7Y5PcVQe2mUx+yjqZv8A/HyL+Ix/Ou0VbOUjwwznd3pBaiY5NIY10ORL0xv37H/DUyR/0qt05j4z/wC7UiV8KefKhQurB/7duMAgLsXBOeyAVVNzirbqp9/UF6Sc/vD+XFVWOO9dDAeD6/lQoY+J/GhQGkj1KBwP3q/LNJubiIpkMM5qJeaZbpE0kM5YAduDURtJumVCsigOMrgnHbzrypI7tstbO+t4n/fJuQ+WaRdahA8xa3RlT0zVEokjmMTKS4OMA55qTLDMijcTGfPjmrtRNzos1vrjGFfYD6GlJHNP5MRn7zcD86j2VwLUKHjbxF/iwDUp75JWJMoBPrxULYr7KVYb3UDz281b2Nhps8eVYs6+vP5VTpOuCHbPpzUjStUisrgll3Ie4zUaZqLRZwr9mvQgjBHo3nUzV7YwQxXcTYR+4XsD6VQ6trUFxcBrdCoXsfOo8mrXk0Xglv3YOcGlNjckbHQtffS/9ZiWzkmZdjfabaOYY+Tg4+lVGuahbT3DyqYg7tuKxRhEBPooGAPgKz4MzsA5IB8zwKkG12AN4gZT5oP60USOQq5vDNF4RjDJ/iFV8djLLLm1Dk57JyKt4LWOS2ZkUbl5JY5qRbT/ALoeJLtA4wKpCpuLS7tkDvDkHvhskCn7c2LceKxb+63u1KvLvTNpfbO90p9xxJhQPTb2PzqsvJhcnHgKfQ+dOwTpZY4lCRBULnHHHzNXug9VHRSphJ90YAU4rG2lhcyuZNxEY4G41Y6fawBt1wryoD/yXORWJxi1TNwlJO0aHqTrvVNbYKUAUcAVns3s7ZcOM/DFdKXq/p+36MOkabodnZzvxJcbVMjD/ePNYae9i3EoMkn0rljaSpKjpO3y3ZDNi3hl5ZNp9BVjp8NtZkuyJIQBt8TkCq6aSeeREQHk7j5cCnEs5H/2j/zro+TCHNRvle3l+1zRXhDFo9ke0KOOKpLeK7bxTCInWIbnDSKCAfQZyfoK02ndNXOp3MNva2k1yzt91fOupdRey6xs/Z1DfQaLqcetKGa6DFTHGijJfjy5/I1n1Yx4L6cpcnGLDUHt4WjeGJ43OSsihvqD3FTtOOhXVzt1Zb6O0KnItWXdnywWqoubCdgl3byMI5BvAdcYzUmO0uEiBZEc+eDzXTjsxz0yZeyWkV662L3BtjzGZcFtv+LFRYiftZ2qHjbkkHgGl2VnHdTskupQ6aVXIeeORw3wwik/U0y7kHdtDFSQGGecfy+dCFtBPGHCu7j05zUtGZfeQb19VPP4VX2c2lzwiO9We2mPaRDvX6j+ho3iktzut51nTyaM5/LvWPNG/BbG8SVoRJtkaFxIiyDBDDsajdS213e6MsGmwFIogxaNCSSTyWPqas+kILS8ukn1WWGO1VsNkZY/StTeWOlWcE0dldpGyhiiyqSWB78HsQK82bNGL2nrwYJyW4wXTN+bbQfsksSIUQKySDluecf586ptc1W9s1u7OAy2kEjbXtgxKsB5kdjW70AaJDcfadVhjxDGZVaRuMntx/I/OsR1Lczw9YwXLIGhWVX8Hb9+MkHBB9R61nC7mzrl4iV/TMN8+riOzl8SGQqpEfJwfUeRrtX7bk6dtvscM0iSzR+LChwR7pxggdj5g/MVx3pNbmS5updOmNlkgNIHwoy3GfX1+latunoLqJ5bXX11LVHXmNW3MOfngVx1MVLJydtO5Rx8FV0pr0h6vkvWl8NQ7OwweSe4GK6NZ3K6JBddR6rJIvjE/ZYiCPEXgnJPmOK5ZPpL2KzJcK1vdBgDsfJU+Y+f1qsuLvWbjVl0lNRuDGMFVkmOGyPPPFb9CM22nwZ9eUVta5Ox6H1V0/rttfy9RMPBgtdlsgb3lJJxj6/yrNaH1vawWa2Ud1PZTRSMqvEQuVJ4zg47Y71N0L2V6pDpEt3f2cszyRb4Y4pBmUHy+B+BHNc3NlaW2qhpIWRY5QrwtkMPXg+dc8WLG00jeXJNNNnQLLVtL0vXN+qakl/BNl3ZZd+75mtG/VenXFkltBteODBAwcEE4xj07HFZnq3/AEDn0VJ9PLLdFQrwtCwdT6hgMfnWdlkn0COxmkg329zF4sEi95lJwAfTGDx61mel3tSXZY6lQTT6O1S6PomtWN1NbIIVuGZmiIxggYP04P1xXNbjQzfXFxY53LboGLg5UsDgZ/DFN6X1Y9ppKHfIH2sjAtzJk8Ej5Z/Cnek+oDc6zFpVsfBtnR/tLu3dBk9/y+tZhGULLKUZUarQ/ZsLa1guNQu/BilQSoyEBuOdpB79/wADVhd6d0xY9PzNdJLBdGNxC7jBT3u+KorPqO4v+of2JOk15bwyholJyyoM4x/2TirDqjrXR9BmYw6ZJfWauEkiugD4QI7Dvj61z3Sk0uzptUU2bT2DyQXnTUo8Z7gW7yMjgYC5AyPhzmui6LdJcdPmSKORIjLKVMi7ScyMc49Oa8ydF9VaxY6hBHo0cg0e+lkMUUYJwd3JIHpx3r0N0/f3X+isEEsMs9wq4Lbdqnk85P8AKvdpZbJtM8OrjvimjPdcD2im8t26Lk2WpU/aDtiJLZ4++fSsd7TJPafF7JNQ/wBIJWcMWW8IjiA8ElAv3T6k9q6B1xqt9oXSFlf20g3NqBimO4L7pUE4z37HiuRe1Hr7XeoejdYtrgxwWRhiwkXvK37xeCRn0zXr37ZJHzm1RwMtRMeKI0kmvacB6xOHc/CnZDlgKj2jctTqnMyD1YUA71MR+373GceM361AwfpU7Xwq63eAMX/fMMnz5qKhHIxmtmRGw+q/nQpWT60KFO06t7KdD8GGbROv7WdZuUW7tWj93ON24cEfKsRr2jNo+oXGmm9ivGtpNv2m3YmGTjhlyAcVpf7R+kR6Jq3T+jogR7TRYEk2jGXOWY9/Un0rPdMRNL02DywUsG+OK801Ss7Q5Zkrx1jv3iMJ8QHO7d3881byJrFrYRXuoWNwtnNjZNLCVQ+mGxg1D6iiQ6ssgBAkjU/y/lXQPaJd6va+yzRdKudRuZrCSWMxRuGVThGJ2jswBIGc/TzoqdIO0mzENe6ayoZEiclBuIPY9qSE0y5yInZSPIHNUPHPPyrrfsCi0SDTde1HWtN0rUYYjCiw3gJc5Dk+HyOeB+VbeNRV2ZjJydJHNbmxInVIXY7vPGKiyW0ttKgaTxA/b4V1TX+oPZ1quk3lnovTk1nq0su6GUgqsSjuMbiDXOtaWazELAqQwJ5Gazb6LXFgFjcCMkxNyOCBkfiKVZ/6pH+8Qux53Z7fjV3qVhBonRWm66mvW13d3z4fTkQh4O+SWyR6eQ71n4tfVlVJLdm7AAYNKkLiOz6hAV99yD8QacXV0W18FYw2fOrHWOltUs4hd6pol5aQuuVaWEqv4/UVRWqQRTEMVkXHZTyPpU4IPrqEpUqjhR5gGkmQnGXzn41K/Z0LIzxSbSx9KptSguYHJDqR+FE0ytNFvGkeMs6/U07JcW0SeGkoDtx7vkPWs3AzON8jnH41YWCwZ3yEk+hFVoiZdw3kACpFbh1XAAbkfLFWUDXUzHwIY7ZGP3Il2gfIVD06exTbuIA7nitl0zNopnRri8hXGOG4ya82WW1dHoxx3Psh9PdBa91Pdtb6Lps95dMOSMKox6s2APqaLWejtc6YuDZa3pk9rOh53rkH5MOCPka9Gey3rDpfRbcRLrGnRhgdwMoBJzS/ax1Z01rOkzQnVNPlYL7gEqkk+g5rgtR8l+Ts8Pzd8Hky+neBpJYfDHhqWff22jy48yf0qT05rWmX8yJK/gSeaydj8jVH1vdvBql/pcWxoFnU+KhyGXHC/qaqNS002NvZTNcK811F4hhA5jUn3cn417FFSjyeXdtdnpr2d3lrp98siqmI1ADcdzyfyx+Nbu062S81/VLJ2Uxm3RMH/ESD+VeRdL6p6h6clht48PGQGEcgJ3A8d/Kuj9MapNJ1PNJNJHFK6K0iBwQrAds/M18zLpZwt2e7HqIypGk9ptlb3c922n29usxUrEv3VBJ+Fc+e2lijRZwni7ff2ds1e6n1Vpx1eS0ubsRSJIRl+FbHHB7HnI+lRLlY533LKjA9iGFdMG+CqRjLtm7RU+Cj8MoPzpu40je0f7Nt7p5WP74Z3j5qAMgAfOtn05oEN5dJ4jKVz2zXpv2Y2OiaJpKCCyt0mK8yhBuP1712WeO9RMPBLbuPFV9plxGR4hD7Rjb2IqDHHLHNiIOHAzgg16q9t2gaJqDvdWlhBBMAMtGgXcSe5xXnrVLWOCdkJBHP4VqGZNtGJ4mlZI0y5j07R7HUJFEsqStuzhkyOR+WKsbHWNPuL26ur4SeEYtxye5PNZ46jbxWn2OXb9nVvcX+6T51VSELFcRLcrIrKdoUZyDXly4nKVs92HKlGizn1PSZoFfw2y4G49+P4yPifL0ptvseopPPa5W4aREj8QjCKWwMn5E1mdPtLnT7V7p2UpjOw/e7/GiGoGzv5Jbd2MLlZFHqQQcH867rD/acnmS+pHWdS9nWpt08ut6LIZrZFLvZrGAcY94j1IPr5dqw002mERSaVDf/ALRCEyNgKgA8sYyTXUrPre5j0tf9HXlubOePZPbJFvkhcjByMjgjkHtWPS5tdAea4u4Zo7vDCOM4VgT3Hb415YLI3VWz1SlBK7pFFpOu224S6rFLMyyqxIAYFBwVOTnkE+XlXRNX6M0CbTYb/StNj1aKWPfbSWt4FmQnnbgjy/E1hNQ6h0mykMlppKyyzIpkEw3BSCcFcd+KpL3r/UQrQ2kUVvGM48OLbXtWk3pNOjwPWbG01Z2K/wD9JH6Os11c39gtjlra6h2iRRngOu73sevHyrmPU2lapqTyau2p2WoSMwVpUQo/zYVlrnrLXLhWS4vp5FbusjFh+dM22u3LW8xaTbgZGDt8/KpDSyxuzUtXHItpLuI7lYPGn3Pn7zkYJ54+mKizahcGCK18RngQ5CM3Cnzx8KmWeqJqC+HMoQnAHOTtAwB+FM67bW1sgmRwA/AXPNe9RTXJ8/c0+GMzzAy+JBjhQuG7dqs+ntNtr5y0eoi3vRyqMSu44PAPb09KzsUkJgdvFfxgR4ahAVYeeTnj8Dn4Uu1fkPJP4cYbB827eQ/nWJ4YtcG8eaUXydl6G6Ta01D9pa7feEgiM0F1C+4Ajn3gvIFMdVy2vUeuymBB9nMGZpe44ON3Hx9fWsS3WN9NYWtjGdkKLJGuDjcB2zn5kfWqzQtZvLSeVRuw0f70nOAPQ/lXyvhZqW59n1lqoNba4NhNPc9N6/pOn6UW/dARS7G3Es/LEY+f5V6L9mFzfydDFNTcvPFO6BjwWXPGR5V55g6w6dt+nI3h0ySTWICCtxLg7nJznA+Z+mK7h7IdUu9T9nr317H4cj3bgDbtwODjHoM4+ldcG7dbRy1G3ZSZce022mu/ZVstoIZZkv8AxF8YgKMAjkkgfjXl3qTWrm+6dnj/AGdJ4QCAyhCqR4I7AEjmvVXtDJ//AAL1iQAMQM8jP/KKK80dR63oQ9lv7LhtidamuA1xJ4WFCAkjB8z2r2OFtOjwpRd7mcyLd6Ikc0VEe1ek847an71PWw3XsC57yKPzqPa/depVgN2o2qjGTMg5/wB4UArXcHWbvByTM/P1qIAVHepOpHOp3OcZ8VuR8zTBOTyMVog3n5/hQpzav95vwoUsHoH+0tpEmu+3PTdK+1KDfQwoZAAwjBYgkDjOACcZ5qmk6bHTnR0yrKJ/9burfxgu3xNjAA4yccGl671Jp3Unty6W1a3jmFrL9nC+JGFbO4gHDZBAOD8cU/1b1BPeaVf6OVgMUWp3s6FQd+Wkxyc4I49K4VJw57NYm01Zy7qW3Bm044953ZSR/dAU/wAzXpnQ9O0bqXonRYdb02zvoreGIxRyJwCAR5fM15l6st7mLpu21OSdgwmEaY425Vj/ACFdP/skdeR22v6lZ9Ya8v7KisB9mjuzuRZBIuNuRxwWooP3OspqqOmXvs66EaG5A6V0xD4YAZEIK9zkc965F7eegY+jL3T7rQrd0sL21jZUPO2Tb7y+p9fqR5V6mPVXRGq2dxHpN7Y3joFaRYYyxVc9zgfCoXtX6T/0n6IujHNBaz28Iu7V9xwpjXIwO3ljt2NZyRbR10uZY8ifg8YacRDEuo3SlJj+7w8HBGAcg/Ko/VxtvHtVtpGljGDkxlDyO2D6fhTN9Ne6tqAuruSC2a5ujCVC7I0YADPw+Pzq01Tpm9trO5N5Mi3VmAwjILGVS2AyY4IrjFuL+Y9eaMMiuBuNZ9ikmsx2eo6NqVvZJPZxyyRTK7ZkYZY5ycZz2xWF6m9nN90rf26avqVqyywyTRG33FiVUlRyoxlgBXaPZR7TdH16WPRL7pz7PeW9oMyR3h2SBAATgj3fXuah+2/Q7PXrYa5ozvEul2cnjR8yBhg/xZ4rrDPcth4MmBpbjnvSFxres9NdUPqGpXd3bWdvbsEmkLqrNOoyM9uAao+mtSuOnddvNVsYFmureNgEaMOpUrg5BB9RXT+mRp9r7PtftkgWK4n6btLttiY37LrDMeO/vLWN6Hubuw6xn1C10C81WyuI2jxHBkc48yQB867qnNWcl9JzuyvZ49chvdUS5a2a4ElwiDbvXdlgM4AyM10P2jaz0f1PbpqnSHT82kwxBo7m3kKjcQAQy7SccH8c1sPapajU+ibLR1mtrKZrqO4kF0QGXCup97/tDisJ0z0zHFb3unJ1BpTiYsFZZQGPGMHPA7eVXPsg6TsmJSl4MBHdRq4UW58NTk+9y35VqbGwE0EcrRPHvUNtJ5FabQvZrFFGzXk1jc7TkeHcg/p3q6k0GdW2eHHkj3QHGSPKuEskfB1jikuzGCwTGAWpa2jRkFJHFWWtdP63Yagl7a6ddTxk/vIl4zU17C9ZTez6ZLaRzuuxNhwM8edc1JM7Sx7Umima5u4ApWUH3gPeRT/Kmbq7u7iVVZ02pySEUc+XlVxqGianNaqbKzkmdpBtCjvVfJYXllbM1/aTWzoxEokXGCPj6UW2yVKjJa3amTUpp5gzR+AGIXjLcgcVRyXJM0bTyOw4XceSqj+laLWNbszG8NkDLcN7hkIwqqe+PMmsxKS0ghWP3ydoCj3if5V6Irjk80u+DUgaZJHHcC5eT3x4PjEfc5+9jzzg47UuPxwbiZFiMiRNtZQeOCfWoen9NTJKWlvGheIK3ujOCc8c/Krd31+TxSJ7B8xKBizSNjjt9wAE/E5zXN0bV+xmJTPqfj3RMaLDECeeFHYAfE08JtR0+3tZPtIMMnlnO0Z8xUTUYXtpfAEsI9wFxGfdz6fOis7xF9y7txMgYEg5HGeRXSuDN8mx0bX7R5vDjnZHB/icrn5VrLfqXUIYcRSXQUjul3j/AOmuTTRW8rs0O2NGw2Wbkc4IA8++fpVh0tLdJqBtzdkQjOUbnd8s9q4yxRfJ0jkkuDeXmu6lcxgNdXzA/wB+6z/IVSXcN1Od3iSk485TUmP7gzxTwwiFm7Dkk1mMVHord9lFPZ+AwN5K5UjKoGySRUqCD7JuvriaPZ4eQCDwx8u/OKrbq7N1eyT/APJx/dFVOoXk93LtaQlV4AzxXo9O1TOO9xdol32pyX86fvmgTnJYds9+3wqDL4gUCL7m7IcrgmnLW3jijFxcjfkZjjJ4PxPwpyBzc3G6VRgHyGABWlBLoSm5dk3QtVu9JuIrmK4aNkORtYgn51dX2u6Drtws2tJeR3J4aeBwd3zU/wAqoLiSyhbA99ieQfKlLLYNHk2q/wC9Tak7ojm2qsvxoOhXabrDqxVOOFuY2Qj6jIqNc9I6kwYWOq2V9txgRyjJz6A4zVQs1gF92Isc8AVeaDomr6vcoun2EigsAG54+Zq9Geyguo9SsS1ne2QJU8h0wwphJbaS2eGSAoWbJwOR6c12nqfSrSzudP0q9mW+lhtgJHRt2Ph9KwvUGhWVrqH+rspR4ZJAOeMYA/Wl2KoxToLVw1rLvG3Jz3BoT3El6V8VshRxVrbW1q3iI4KtgYzyM1X3ltHBK8ciFSO2Dwa0QrpIzHJ7j4PwNTZbl/AiDW0I2jGfNj6miRI09+M4I9RkUmW7kIwwQj4IB/KjVlToYSUmQEEgqflXc+mrC01z2a/atI0aNrlFFrMpQ7fE4LtkDOSMd/XiuELjxs+TV6N/sZats1fWdGkbKz26XCKT/EjbT+IYfhXPJBSR0x5HFlt0V7DdOg6dbWOo4nW7/eSi2VsKq4yoPnnj866zqFpbaZoUFpZxLDEqrhVGBnFXPUzj9i3nxRh+VVHV7hLKNc9sfpXJxUUb3uT5I/VkRn9hWtr3/wBUkk/8L7v5VxT2i9MaFp/9nDSNbt9PjTUbuWEyz7mLNu3k9zjyFd+mtvtPsf1SDGTJpVxj5lGNcP8AbLNt/s09KQA43NbH/wDpMf511x9I5z8nm40TdqB70RNaMi7bhW+dT9CAbXbBT2NzHnjP8QqBB91vnVh07k6/YADJ+0J+tAN6mM6jcsBkeK2PxNRmyTz5U/eOTeTHvmRuPrTB5J9a2QLPwoUMt6UKA6QlxDY+0npybSvsM4skiZV+0CKNyhJILnABOPxp+fw5tV6jkgZGiXU59hQgrtLHGMcY58qrOgmhvfab03btZ23hvMkEkUyrIj7mYMWDgg5yf5VZdO2jydQ9T6TaWw3R3T7IoxwqrKc4HoFU/QVzinVM3KS3WMyNpklhosOrKklj+1UE6PnBXYc5qP7SOl9A0LSpLzQPtENzNqD28UTSAhlVFbKgjPdj5+lVPVuma9BoySSaddrCLoSrIsZIAIKgkjt5fiKd6s6kaSPp6OXSpZvs9nK2Zwd0jNhS43DkjZ35HyouLLakkyT7H/aTc9IPeQCecT34WJ5NxwF5445/ir2ZZagbr2Z6mzXpaZdNkdkcDKAxHH6GvnRPc7r2W4EKRFpN4jC8L34rs/Q/XN9rU89i729rbrpMxkGV98iPGST3J9O9csm6LTSOuOGPJdun4Mr1H07fRdC6f1IZy1pe380Zhx2MYA3Z+pH0FPaZ1BcN079jRrZbrSp/EN27ctF2Hz8hj0xUm61u5PRujaK1tDFBbTTzNIXVmm8RgOU7jG3GfTFRb72ca/fpJfabamPSyrSCeZtn7oZPK9ycD09KzNRfDOuNySc/P/JF6Zg1mS4v+oun7GXUrayGb1vs+6HY2SysnfZx38sZ4xXdeourNItvZvDp+g6noOk6ZrNoYtQhksjHPGTHhjx3Jb8q490N1zY9L9KXNpZw3F1el1MKygeHkgjdgfM+fOawutajc6pfPcX8hkkck4GFVT8AOAKqTtpcI5zyKUVfZtYOstH6WF0vT0d1q9xcwm2lub5yITHuDbBEO65AOD6VQax1t1hqqlJNXnigI4itcQxgemFxn61l3/ujgVN02Kzluo1uZzFFkbmA8q6KMV2cNzfQiax1OaH7VOJyjMAHkJ94nPbPftVj0hpl8vVMMItVlkgcmRGAbAHBOOxIrRdV9UXmqrY6fpyu1rYriKRYyGY8d/Pyqh/ZuuzzSS22nak7sckpbOTz8QPjTOotOMGdNLujOM5R6L3rnx9P0cn7Nb27yag7wNGgGYyNwYH+IHcAfIYAqp6Jn1y/vZYrbX7qyVMEYlIBP444xmqvU9I11IxJewyrHGDtErgED4KTkVddGavqvTSGaK0t50ZtyhpAWBxjsD2xXnxQWLHTabPbqpT1ObdGDSNXdzdc27vAnVVrctkbi0i+IpOMEY5HlVLq+r6/pUQbWbh76OQFEY3MhEbf3gMjn55p+46y1u8LiPRrFHkAJZUyxAOR2HliqfXDqt/aY1Nra1hQszAJt3NgnHz8hxWdqk+TrieXCq6f3NAmoXF1owuPttmdqllhedmZfkGzWY6m1vV7yzSCS5lFmnJiWRiM+pBJ/pUWxZZz4VtE0hjXON2OPnkU/cyGMqk1tHArDJLzBsisY4Tg7SPfqJaPJHZJpN+UVWhWD39y6QXSKwI9xzguP8/rWslmure2iittK0YCABi0ChnzkgHceSTnzJ7VhzILfUPFs5zGUfKMM8Vax65qN67G7upx7gDGFAMgHI7CvXJblZ8DH8k6NbpPUVzNY38ojim3sBiSONW2quP0+B5571R9V9T32oXcAjC2EKY2NENpz6kjHn6AVU2Uts7mIMVUEkEqScZ+FL1eezaAxRxuzjjO0gH481xjBqZ78jwzxcd/lwMXtuIEOZfGJJDSLyvzHrUmKKKza2ubZvElRg5kxuUfDaRyR86r7KG5dGVArKFJ5btRW9zOlpNFHMdoHC7RjnvXape55ZPEn9JoYYYpJRLPd48diDdSjdgnngdl54zVvZaNYw20YMSSu4Z2kPJPpz5d6w1tJPNGbQK0hfG1QT3+XrWi6XnmsJxb6ms0AmizAJQRwTxgHyPr8KOLSOMnBvg09rEscEaoCFA4ySf1qj6g1aU77OHABO0+ta2awu7ewWeVI7YFfca5cRg/HB5P0FZqPT+n7eSS71XVpr2Yknw7ZNqk/wC839KkF5MylSpFENyQiJASx4wO5NSoemtXYb5bSSBe58T3SB8jzVi/UqWIZNB063sGYYNwR4k2Pg7Z2/8AZxUVrq5lgAnuZHZzudi2TXbk48BXMdunieOE3H3URT91RwKqZlRSfDZ8f71LmKPK3huSM8EjGabIBOM1QKtooGcloy3zkx/KtFo+n2TqPF00Ss33d10R+WKz8UUefvc1LhubiAgxkHHwowdL0PQhEn2uDpS1k2c/vbo4H41t7LXuqbPS2tbfoe2SE877a4AYfn+tcVsOsNbtIjFDM4j817irGPr3UZOLuIyKVxgcfpWKZrgv7rUtUfW2lu9Fng3NjYBvx9RVP1HqNvdyzPMZIFEHhomxiRlsnv8AKqtupEZ2Z2uAT297OKjvqtq5LeNJ25zVSIRrG5tUmkz7ysQAHHGPjUTVGtE1Fo4ZxLCT7rZ8qmPeWshGWG0egqvvUtnYshDDyrSIyLdQOozGQR3wDUNiBwakBdr/AHuKYkUbzmtGRIUkgjyNdZ/su3v2X2rWSBsCeOaJviCpP6iuUxAj3eCD610T+zsGT2t6MhBBMzDkf4DWZdGo9nsDWkkTRJ1kneYySEgsAMAkcDHkKqOu5SsCDP8AF/KrbXyRpkaE5JlQE/8AaFZv2gykRJz/ABGuGTo6w7N50tALjomO2PaayKf+JMfzrzd7c457P2FdJWU6sjo8QZWJJBEI4/OvTXRfu9PWSelug/8ASK86/wBryVl6a0uHy/aEv5KBXTH0jE+zzOT8aQ54oMaSTxWiD0B/dn51ZdM7j1DY7c7vGBGKrIP9mfnVp0kok6lsVJAHieY+BoVdkaYD7S7c5LE8/Okuc84pbjdIxAHJOKRg4ORWzIjPyoUXPxoUBqo5Oq7SVL63sNLheAMsd1C2zwgobJDbhjGG5pRuuummufG8Wee5DRzf68CzBvdbPvZx73J9Dk8VRWus2ULnbf6lt2uF8SJHwWBB7n/Eaei1mzLF31vVAXZXYtbRscgg98/AH44rmrXRWk+xq56lvYEW3MZSW23KjrcFtpPB5Hf4c1p/Z17P+sOvY2vbYxW1nGhfx7iVveAOMgZ7ZyB6kHGcGqzQdL6c1JZ9V1nV3uZ55W8OzhCrK3PLvyNuT2ArV3HUT6P04NF6dXVrLcSwyFT3AMt73c/iMCuWTLGLrye3TaKedccI5/1T0+uh6xcWN5qNtcC3Yo0kTbgT5gZ8xUfSNZstOkjNtNJA6bgJkjzJg9+c1Q3txLe3LzSsTk8DNJgtzLgZABq+m5L5mb+Lx4ZVhgvzfJ0zobrPprTNZ+06ml7dFyB9odAfC+OCTmu5jVTqlmX05pb6wuIuJfFjCspHPGK8oavp32HSrJztLXO6VSO5XO38Mg1rPZJ1pN0013ZXLtLZTRMY4+Ttlxxj5+dc5YYpXEx8TkzTqfkt7Xp3TNG1m3v0bdJbRveJHMTsPhnP8IzxXYNGv7a604XGqWtqWZyEZIdwZcA55+dcdt+sp2i2LaopKsjStKwJBPbA8qn6f7UOo9MjaNL2wWDcWICNuP1Nee3LJcnwej4HUQTajwdWu49KnPhW2kWvvEDxFtU3c+mR3pm9huV0nVdQsbSW0NnCzRBYIjlsdiAP881zK89s/UIKtDeWzYGHXYcn5VVa17YOpr+wnsRLCkM6FJBs5NdZYnL6TnHIsLrIrJF/1B13dojS3urRonAEQaPH0XBP1qZoXQ/WGvIl3cxX0drMRukn3bpF9QCcmj9iWh32vahJrupzztp9q+I0ZziaXv29F4/EfGtv7ZOu7jpjRUtrC4K6jeZWIhuY0Hd/5D/hXFYXu2n08v4tFY/9KNFDfdJdBdNRvH1JrEguCmRCzbW5H9xQWxWW0/q/pXTukLS2stGifVUixcXMkak5B/gLZ5PHlWE0y4s7q6u7vWrt3YRO6hizPPKewz8zkk+ldg9lY6K1IW+nabopuruC3Vru7mtxtDYGcbieSe3Fd3ijjXJ8t63NmnbkYe11TXdcYnTNCuLouMEorOSceZFZzXpbkzeBe2sdu8bEMiqAcjg5NehvaT1RF0roDtA0Ud3P+6t1P8Oe7Y+A/lXm7Wbua8vpJ3A2542rgDPpTE3KXXBvJGMcLm+x3S7O1umEY3NKTgJnv8quNZ6Sv7S5KXGl31uwH3dhIGPjWWDyRSB97RsvII4IqzHUmpSbpJ7u5nl85GlYk/M5rWTHku4s9Gk1mlcNmaCX3Gp4ryxleEMbdiMMjgKSO/IIoLdxvazQMiLIyjD/AC74x61Hur64vpAsh3sxwPMk/OrA9P6nZYuby0aOFRuYiVO3411jHj5uz5+bKlNrG7iys068NpdLL4YkUMNynzGauL7U9Juo5JBbSIzsxCmTO3J+VReoRpElzE+iLJ4TxgSJJwwfJ/kR+FSNP6R1TVXjg0q1knmyAyYwFz5ljwBUnjjJpsun1uTDBwXKKiKWRLhZLfgKcgYq3bQLqx12zswLe9a5AkjEUgdHz/Dlc+fFb7TukdI6StDL1J1AzykZ+w2Tdz6FiM/pStO610zTVaHR9Pj0uEDGbdQZX+bkZNa/I8zd9kbp72e3UVtJe9QNBpOnvIS6fafeK4+4MZ7H0yakXXVOgdPo1p0zp+9gf/ephuk9OGPIFZvqPX7/AFiYyTXMpTyDtk1QEjPJzVUfLM7vYsNV1W/1W5a4uXLMahCNmIzmnYJAPIClyShmBZ+3pW6og0sYWQls4Hag7ttODjPlmiubku+QPxpEatKcg4+FABV90tik7Mn40+0TqgODj5UqOM8Oe1UgmO3kblRUi2iYHD7jUuJojGqlSOeSKWWWM5V1NSyjcdsrNlWKn0NOBBD7zbSPQ0i5vPCkwhBBGTxUWe88Ugv5UBY7rKSPmJA1MrBazZ24U+YqK8lp7pViD50zOyoweJyVPoe1ALe3iDMpIB8qjzLGBwwFIaRmbHJpaQNL2FUgwFJOQuRTcyKDnGDUmSCSNseQpTqjIpYYIpZCGCMAeY7Vqegup7npvqGz1WGGKWa1bKCQcHIwR+FZaYBW4o0k8jRqwnTPZXS/tF0PrPTraK1mFvqAlTxLSU4b7wJK/wB4fKnfaHL7qD4tXkDT9TmtrhJoZ3imjIKurEEEdiDXTdK9q11dQRWXUObpUG0XKDEg/wB4fxfPvXDJF0dYSVnsPpT3dKt09IlH5V4x/tLdWanqntB1Xp6WRDp2mXjC3QIAwYqN2T585r190BrWla1o0N5pGoW95ARjdE2SD6Edwfga8Yf2lrdbb219RqON8ySf+KNTWsf0kn2c2JoieKB70T4xWzI9C37v61bdIMV6jtG9Cx/9JqnhP7v61Z9LqG1qEEgYVzz8FNCkfJ3HtStzYwfzpC9s04MlPKtGQtzfChSc/AUKtkCbTdJx7uuRt/3LCmhYafnjVEP/AGDW3u9AfxpvtXR0domMqYjIcfLmqnU9AtdO05L+xW/nvHX3rea1XwoyeO+7cSB/h715af8AcfTWoxf4l+5A0XTVS7jms7nxpdpI93A4Oc8/KtxqPUBs9HuRrVoDezW720c7yDZGJM8hAPQetYG31XVtOPjiFoygKZMfugHyqLrGr3utW6RXKxqInLAqmCSRXL0pylbZ73rtNjw7IRX5cjC6fp+MDVovT7pqw0/TLKG4HjavDENpI3AjPHyNUUFswlUkcZ5p7UBILlsso5757iu+yX9x874rD/iX6skazeTXs8cUgiKQr4UWxcAKKt+nLDTrK/S41C6iubYxupVGAYEqQGGT3BOfpVXobqmoCZlQmONpFDjcCQMjIqFeXz3LNuRVUtuCqMBfgPhScJS4Tozps2DG3Kcbfj7F8bC7m3NHc2sjMTj98M0rpzRnTVxNqkcMkYikMZdtyeJsPh7gOdu7GazcE/gzpMgIaNgy/MdqsBr139nWAxQMowP9kNxwwbk9/L8zWFinHpnpzfiGPPSnB/qauHTDJbvL9l0P7Y0g8YPkReHt4Kf4s5zjntis91DpjDVljsLYiIxR8oDt3bRu7/GrDTdbvpZ/Cn0y3/1klVYoF893GfjR9T6Lr+n6Xb6s8Lx20shVHEgPbyIB4qKU1KrRmWPS7G5Wn7HfOkJtF0bpmw0u21Cy/cwgPiZeXPLHv6k1kOtOhLTqvqeTVrrqIJCyKiRIFJRQOwJPbOT2865HcdS69LaeE4hVVXBdbZA2PmBVV+1b8drp6ixZU7TObnpWqd/sdI1HpnoPR+obGymvhLAiNNdyyzbgQOFTC+ZPPHpWhi9ovQnTdu9voVhNJu+99mg8MMR6s+D+RrjUWq3o+9LGf95QaeTWpEDF0tpGPl4AxVcJv6uSf/Mvpk1/t/6XXWXXN71Dq89ytukVvJD4KQyASFFI5IOOCfUVS6lreoX0XhXcilFULsVAo4xjOPkKk3d3qNoiS3WiW8Sy/cLwbQeM1Gl1WAjDaVZ5PPugj+ddIuSXETLxYW/5n7Mqsl2LNk1OghT9gXFwY/eE6IG54GG+GPTzq30w293fRW66WgZ1DMyOfcX1q5DdLLBJpK3l6lpLOsrlrRcblBAP389mNZeV/wBpr4TF/lX7/wDRhEXZGSwwThlPw/z+lX/SMVpqmpNa6xqr2tt4TEM8+wMw7Lkg/pU/XNNtbWWG3mt/GjWLMEkUnuuhJIIPzJ+VaDonpzSYyNSvbU7lGUilbI+ZFVZd3FGJ6WONblNP9f8AovNJ6J6SgjE6241GNlyJhePtTjufcUEfImlax1LBpNgLDRVEUYGNw7t8flUDqrXGdDBG+2LttXgYrE3dy0rnnitxjfZ5W/YRqF1Ld3DSTOzsTkkmkRMiHOKbOCRSyVVea6GRu4kLk44FNIOMtTpC9/ypO3ccAVSeQRBicKCaW8bE486k2cY2k5p9IP4icVCkOO2LYUinorZ43DDuKsIoUZe4zTph4JGc1LAuNY7m22FQkgH0qCYSg2eR/KpkQkAyBQubfxU3qxBHcUsFbtcPjNJfcG/nTzRHdy2SPSkzKCwEZJB9e9WwMMWkIUHJ+NNzKduGjx8RUhIJM57VKgtXbhhnPPNAUygdiKkQwxtwGIPoatZbCPwyyrkjuM1CBjSTIGMUsBx2/hnnGakRtHt5UZHpR3MgDqAM4AODSIotz+6fveRoAOgk7LTDQAtjbUtN0IOfKm5Zo9oZVPxoQrbm3AzgVDeLJwO9XMirIgI4NMC3DnH8VUUVTxso70Uczoec1Y3cIVO3IqucZNCF5011brnTl+t9oep3FjOO5jbAb5jsfrVh131ZP1zdrqmrW9rDqvAnuoUI8cAADcM4GMeVY4oQSaAdlNHFFti5Inj5OCvqO1NNwKeEmVOD9KbkUbcjkVGiikP7urHpo/8AtYE+UUh/9BqrU/u6semsNqL5Pa3lP/oNANxnd6UsnJAFNRgEZxjFLzznNaIHg/ChSdxoVCD6da9Ujj9t3hH+J81q0l6va2jk/bqSB1DgPGDjIz6Gs/J0Vcx3Etu2oWnixMAwDZ+uRmtvYwSSW8NvBiV1xFhT3Ye7+tfK12eWOMXjP1f8PfhuDVZMkNT4XuZTV4upL6PwrzUoXjyDtC4GR54AqqOnXcX3p4SPP93mt7daPqZ5FhPjGc7eMeufqKoNWtp7SXwriIxvjOD6V58Wryvhn6DJ/D/4d3Hl/mVgtoFtxKVUlVyQOKrtY1HSZbCFbGzuEuxjxZZXG3z4C4+XOat9OFi95BE8u9mOGBO0A57VvPav0lpmj9K6XeadpWZJjl7gxnag44bk5JJ+FfWi+rP57nhtySS6TOQadPKJZ5lTe7QOCQO2RyRVdDFJNII4o2kduAqjJNW+iWU97rkWnQsqNcSeCWA4UMcE4+FdA1nUNK6N1iHpTpr7NZ3A2rf6vcRiSRCRk48hx5D5fGujlTOSjfJQdM+zTVb9RdazPDodjjcZbpsMR8F7mqlUjine30uw8V422maWunavpejad0O2vz6jeapfXrKkVzeuRgE5JVPLgHvnvXHPt88OozTW0xUM5PHY815ZKeSTR9vTTw6bDHI+2+err7Ftrs7QLZLIQ06Es+OBz8aVcapJPpFvprXbPGCw2BiQM+fPBqp1XVJ78RiZI12f3R3p61lhCKMyblXncMDP410w43GCUuzw/iefHqNS8kOVxX6EY742Mck0mBwV3YpaW9sqM8jMy7SR4ZBwfLNSLgwSyFg3J7+VORRx+Ew3HB5PvcV2s8FEDwlaMOkcg+ZBGfwqZoFj9q1m3jmQGBSZZsD+BRub8hj60sBCpUMKuLDdpmhT3yNtmum8GIg8hRyxz+ArLkWiNqOq3vUWh3xuIIxNDdpKipGFOHyuOO/OBTbdC66sDSeDG5HCqjg8+eal6Xd3N8t7ZySu3jWr7F3E++g3qfn7tMahdFteuY5tUubWNNuzY3GMfMUV+C8dssLfpvXrawfwIFSeRAhImUZXHIPNVi9I9StIwFoHUc8SLUTUdTvLaRBZ61dyqRknxCMfgaYXqHXVPu6rd/8AmGijIbomtgtZ9M0q1t9Wg/1kTu0EbHOFIGT8s+Xzq58ZrPSZLm4yobhc+Z+FVOhiUxxan1BcSXMyJiOJ2y3ckZ9B8Kr+pdYn1K4AOEiThEXsKKIbIV5ePcTFn7Z4FMcetMqGY08BtGK6GQDkgKKDJRHI7UDJ/D51QIkUgZNOWvLHIoRxtM3Pap9jFGDyQD6etQCoI8DHIqwS1Zowdp5p+1WIOGODVza2iXMq+Gw245rLYKOKykI9wYx6ipUMEqe62MH4VqTawwlUaIMSByKavrBJItwUggcYrO4tGWx4bkbVPPpTkc20k+EvPlTVyXtrvDxlkPrU2DbcLwoX0rRCDeW8bkTQxEf3gah7LfwmYIQ+cj4VayWNyrM/iMI8+fapFrBZXlvIqKEnUYOPOlgpYnje2KsO/ANLil2FVYrleKYmg8J3jOQ6nimGy0gBGGHn61QW9yP3BkAXPzrN3jEy5yOTzVnJO3g7HJ29hVW4BkwO1VIEw5Vxg5O0UaE7++CKeCohVjyCBmnXt4zFvVhzSwR5C7Dcq9u9LspInV45ERs9s96UiGNOSDxTYVEdXBBVu3qKEHHtlU5RcZ8qbkiK+8sZye2KliVGXb/GO1JIwC7Z+tLKVTOGbEseVHlUG4hQNuXjzAqznO/JwOfOmJolaIMDhh3BqkK0x55ApEsJK5xUhMo/PY96m+CrRbh51bBQcgkHijjbDbfI1Nu4OSAOfKoBVlbkYIoZHZIm8N9uMqM49RUvpN91/cE44tJjz/uGgCs9uCB7yil9PR7L27cDCtZzf/LUNCAM+YFDGPPNEKWjLk8VQFj4ihSsL8aFShZSrLKGyJHB8zurvOgdT26aDoofTl32sQJkXaXc+GVBywPYnP0rM2ns5t7lv/0PUVXaTui1W2kBIHA49aRLeabpzHTXn+zyW37top2G9MeRI4z8q+X+ITnsXpo/WfwvHB60/Xdccc0am86ns2n3/ZpVHYYhhyFJ57ocntjisLrl095eyzsxO48ZUA48uwA/AUq71PTiCReQH5NVPd6rYgHE6t8s14cUcsnyj9XkyaLAm4yX6g6aWC66kt7TwpMtJ+8bAG0eoJBx867/ANT6J0zD0iFW6nupdoJkuJxLj/s42/lXnHQ9Y/ZGuw6oFW4wCVjY8Y8gfhWz6m6u6o1rThjTrCysGiPjCGKLkH4kFga+y06R/NMk4vJN98szWgXdpp3Xv2u5lWO1guixZV42h/ID+VXeudc9M2mr3mo6B0/Hd39zM0rXl+C2GJz7q+X5Vz/3Q0gYMwAOOcGogGa7NJnlUmi66g6k1rqCQSarfyThTlI+FRP91RwKqIuKC5xQXIzgZrVUS7FtyRk8ZqwuDuum8IFo+Npx34pFnbRSJuaQ8+Qq7sl03wTDOHhfZiOTIK7sjG4eQxmjTMqUbpmem3GQ8NTsYcQkZPNSlMcu7avvKcHBqRBEwUNL9wZ93dWWzfBVRM2/G48+dXnU0iuLeytp4zBaRCNeeWbux+pJqLDZ+PwRtIPK5wTTraTGZRvyE44D1l9hfYPp2C9ttZtbgGPEMqmQGRR7ufeHPwzUXq9Qmvzqv3QAB+GKnvp1ozxg3gRhjcpkGT8uKh9ax+FrkiZJwoGWOSccfjVT5DImiaa+qXEsKTRRlI948SQJuO4DAJ8+avrbp06bdwSySw3MrcxxowcA+px6Vm9PsLm/vUtbdQ7t/dPAHmSfStfLd2OjWP2KzInudu15QfdX5etV3ZYtJNUNavd7SYlbLD7x9T51U8vkn1pLuTlj3PelDPFaSMCyVTgc4pO8swHrSBlm5qX4QSLe3BJwKoGW90ZaijG4k0m4fc2BWj6P0KLUklvL+cW1hb/eYDLSN/dX41G6KVVlBI5O1CR8qubfT2KgMpA78itj+1Ol9NMUVtpDyxHgvI3OfWtPYr0vLYfapYO5yqZx8vnWHJlSOQXdrNE37veR5Yq16ZuCJQJmMY7Z86350rTbld5iW3iB4JPvH5DzrLdR6JDb3Bls3PhA9s/nUuxVE6K+M83g/wAA7M3PFWECeJEFLqykc881l7SCUwmUEqoHJJ7Cil1Zbe2O25LBvuk4QMPUEnJHyFKKiz12xjULIMOoHOOcVSXURt4vFhzgGlt1UkQCwzQOu0ZDoX+Y4H86kaZqlpqTRwXZit4pJQomUERgk9mB5XPlninRCPb6nNd2zQYB9ABgVW+HdWl+kyqArdx5Vor/AEW50/URaQSeFG83hpIFXgE4U52nIyQPqKppgyy7GupWVWIILgfPsoqoUPahbtKwumX3+MgVFNoGfds3DP3R3p+F1MQKqwDYYBnL4GO2SaUwhk2MVXdJ7j7kDAHOAQCCPOqCm1q3dYgqRyAFuQV7VWwxq2NwI8u1dJv+lp4Om7HqDRHVFmi3SoSyGNwSDgoV4yKoU0rW3CXC2SOsjZ3rcy9z65c1UwVum2cU5WGWQKGHDZxj4Ub2DQxu3inCn7p7VO1GDU9Dufs+rWLwq2NrSHfGQfiRkfMH6VI2Kto7Ro5RpVwrDJ9Sue3I7HzFQhXtaePa74XDDHPwqrvIniiBB3Mp5rRyWl6uly6hBYRmOFtkrIrZQkcEgNjB+VVM1wNga5tmVX4RgCAfyqoNBWRjvExlQ48vOnLlfCjZdwZQOQfKohhtluUmtLpozn3kOD/PNT/AW7eWNGbfGAZCyMMg9vLzoCgY5c7Tx6Ul9+z71Wlxol3HPIIY0m2nBWKRXYfNQdw/CojRsjGKSNkccbWGDWgVSFhkE5qytPfg2ScDuDUGRSshOOM1Pto3SHdjK47UIivviY5goPPxq6vNA/aGgDUbRCJoh+8X1HrWev3LXOOeD511n2W3EL6dNazk7JE97kEYx6HipJ0ErOR6a2JzG3GfWrPS7WSTUJbCJij3CERkHucdvr2qT15or6B1GQBmGQ70YdiDQk3xfZtTtuXgZZB8xVIilwyMVcYZTgg+RoeeaseqRCdYe7tv/drsCZPgT3H0OR9Kq8n5VUUd5oU3uHqaFCG3bUr5WzPIs2QfvpG3NZaG0TV+pWsSsKPM5w+NgzjPOOKmyQTk84/EioR0mSa7BiJSQngq+DXmTSPTtdlZrVvFp+oz2RjjkMTlSyvkGoDSL5RIPxNXdzobiVhI7Fs8ktnJpsaQi/e3N9a2pRMvHIVpcdu8EUkgUHByQvPer3UOoLVbSO2iaRmRNkigcH61F02JIYzH9nB9DxkUUunxvL4klvtB9P8AhXNyTfJtY51wZ6KRDczM0W5JMjB8smnYLK2nYrGrgjyzVyNPtg+TGVX12t/Kn1solJMMXu+ZCsMflWnkRhYZ+xVLohZfdD/iKQuiOSQpfPyq8SNFwrk/DnA/OhvTON2AO3Iqby+lL2KSPSbiN8xv+I4p6TT7t4WV9h8s5NXYOOzqfqKkw+LnCnHnw1a9VmHgvtGdttOaKLupyeSDzTs1lP8AZyyOcn7uTzWlPjOACwbPcYH86YmIUbdpz6FcVjfzZv03RRWMFzGim4wTnOc8/U1JvVHgGVY2yB/DzU0l8jKD/wANSE5TaYwR8qSlbskYUqMtc3FpJNJHBZSG5Eg8KXOTweOO1aWJX1mAT6mkMl0WO9pLYkFvLG0ilNbQvgiOMMD6HNK1MJbhGPLINyg9gfX8a0pXwRxaKzU3s9KEljZwwrO2RcPECFPovJJqjUEtn8acnfdMQMnPJJ7kmkviJMHua7JHILhnxngdzRvLxhe2aQ52xgeZPNHbRmRx6Z5qkHrYEkE9qmXZxEuR3GabjjCOBjOKF/Lvlx2AGDQpFgUyS7QOScCtzrqjSNC07T4pNsgjEzqPMt/wrOdD2TX+v28OMgyDPyzzU7q2+OodV3Dxn92G2Rj4DgYrL7KX9oiXPTz3l2RtRgoPz7Uj9rQ2TCKGIyFeFD5JBHwX9M0dkt1q7WOj6ep2KQFUH7z9i5+ucfjVjd3iaBcTWFjbwXLW/wC7knlKrHv88Fu+O3GawaK4XGvarOkohu3TJKqkWBx3wDnNX8OrxXultps1ri7ztDHjeR/Dg8hh6H6Zqs0Pr3XrLWYJy9vLb+IVZUjKhSuDjBA8mHNbf2varYaprfTOqafDbRyy2QeUwoBufxQAGx5jn5Zq0VMyMek3+s6pHoGl2b3MqnZIq8KWwDtJ9ACM/MCrC90vpHQLmbTtXE2s6yoBkECFlVh/CMeQ7elPex2+uT7WYnjJHi3lyGC9sbUzWfngW89pt7bXUYeNr51dG88KxGR50on2LjSdY6TOoajFc9OpY2NzAqiQMjyW4GMvszux68cVQ+0bpuy6b6ktF0yYz6dfBNu4feRiAQRV77Q9Ot7K0gitI1j3iQEKu3vGw8vnVn7adOhtv9GPLEVvj3fj6UTsNUUfSq3LXPTxmLSK0lvgPz/8VCBn6Yqk9qUJ032k6lZLGqxSvI6Io4HBJq/6KiNzfdLQIRvd7fB+dzGf5VXe3MNN7TpbgkhSJQp+ARhmiElwighdlKHsuxf0qXC264gBwMyr3OPMVHbgBF7AKB+AqVbbI7y1342+KpJPzFUi7Nj7Urt7T2NdM21k4UTRu07KeeXbArIabFKtoImmmjiSV4wouH3e6cEnBwMkZ7VrPavaPb+yTpycEGOeDcMepY5FZKymgjW4WW4iV/tMx2OwVgC2V4PqDwangr7Zu9L/APbmianpGoTSXkX2Uz2zzsHljZSAV3eY5BFcy0OWRbl7WQGRIhIiZHKgDcPwP6muiezN4ZZNUuZ5EjSPTpSCxxnlex8+RXNdBfxr+Z8oC8kuCfXaKq6I+zqnQhWTojqVJJMTy2yFQTnPutgn8KwvTeo3Fz0v+zDFDcyOxkCvExZAjYyGGcc/Ctz7PoYm6c10SZ509ZBIn8OA/BrnHRDy+MjRRk745MnGdw8QU8DyXmo3OnTRP43Tq2shxtkWTGH8yA4HeqzTIlhnu1DOymBQfEGMYkccj5EfjWjlCGIvkKQ3K55H0qF9k8KGW8YEjZtX0Azn9algqepNCuH6Qk1yCUBLG7a3MbjIkQYIOD3IBwceWKr4z1Hb6dLe2EhudMVQwXO5Np/wNlc+R4rSdX3LD2VX9tgBhrLOD5j92gIrNaMkKae0e+SDHuLsY5IwDzzg5zmtXwGuStg1Syu38HUbJIDIf9rFHtYH4KPdPywKnSAWMbW8nhzIQHimQ5WRD5j+ncHg1Pj0yy1XTb+wYL9qgiNxBLjDOBjcD+IIrL6XdyzWc9hPlxGGaM+asBn8wDn6VeyEC/CmcvGfpWm6Jv8AaHh3kBhjviqRhp9iC13m5nPHhqcKnzPmfhUqxhgd0utOn53f7Njj6Z8j8D38ie1HzwRG41IW3U2gT6FKkcWq2QMtm2MGYAZZPnjkfKsl00ftFq1rLjdgjnyxUnW52tzZalA5EgIOfNSDRami2nVk0tqB4UyJcKo4GHUE4+uaLoPspb6FleayY8xZeL+YqvDAgfKr/qpDG8N7F9R6fA1nsr4jBex5FVBisChSc0KpDdC1BPK4+NBbRUlDDJPlirb7Ljjbj60+LAhe7Y+NfOyT2o+pp8SyMz8lurMS0cn0plrLJ90HB9e9aGWzcHKyfrTQtZs5Vj8ycVmORvo6zwRXZUwaeysC4kUfBQf51OTThPGWgW4kK8ECEkD6g1NSK8kHhC4Zx6GQD+dN/ZrqNjwUPqtdbPC0k+CujsfAnBmhk4OPeBFPTwqzkoIyM8qRj8xUoR3DH33c/AsTToifI4H4VbIVckS+C8bZ2kcDyBqEto4yAYXX5kH860NxA3hnIGO+QaahsvGiZ4JEaQD/AGbttb6ZGDSzVMozZsTyuMevP6VIitolT3kBY+i/zqQ0biQrJG8beYNLSFfEACsSeO2aMzck+xr7Ip4VNhxntRIiE7JYVlHqvBHyq4jtH8MDPGOxxn86jSRMkn7tpFP+Hipwa3SXkqzZx7yFaT4Dz+vNOw2xA5ZyT6mrFUdhmQs4z3cd6ciiTvtwB8ajo0pSfFlRPEcjaWBz5VQ9TTs1y0KOWA4J/lWi1C7Ubo4TkgEs3pWJluDJcM55JOa3gak3Xg6azBkw44+o+X4ElliCsy5bbxUecswMp7DtS7glgrf4ivyoXJXbsHZcZr1o+aw4I2nkSJRuZqn3SLaeFagjfje/zP8Awqw6Lsg32nUJANkMfu59Tx/OqS/laTUpWZtzbsZp2UlFsF5M5A4FR3ORvb0pcxIiIB88n501sZmjTOd3J+FAb32WWkcNpqGpTYHg2zlT6EjGfzrN6PGb3qqJMkjxcnAznFbS3Q6b7Mp3C7JJ5NpJ9B5VnPZlsHUC3cm4KpO0gZOfL88Vhe5TYew+4jl9pVjbyBMtEpHGfewfzoraK2+2Xrz7BcJO6LuHOfEkyOf+zWKs9WvunOo7fV7cSRvCoRmA+66k5B9K3I1vQur51uLlxYX85JknjUe8QONy9jUZpexU32k3KXlzN49okU0hlRiXL4KqMYGB/D60ehWAXVbbc7yDxFKgDAODnzz51Zapp+raWF/adsWgIBjmBzHg9ue6n4HI+IpOmT251SzkLMY8FW8iGIIz8qhaJPskYJ7TtOdTgfarhyB6lgP/AKartLWSX2pXjTN+8OoSsST3901b+x0A+0rT2WMsoNwwH/ePg/lVdpsiN7Tbl2Rn/wBdlJA8/drXhk8lz7RCrS2UDSFs7xkHnPA/nVt7fWMer9PQh98UccBXnvjFUvtGH/tSymAbw25Ckf40H071ef2hMx3nTbqFY/Zoj29FpFCRnPZ1n/SvpGIuDuazwMcczKaie3dRD7R5Io1XbAkox8SrVZezcqeuOioymCTZYJHxY/yqt9tqRx+0SaMSrI2Z2kIPY7GOKIPpGcgG9HlZcYC8fSnYvfKMPIgjJ+IpWwJGzZIDKO/yphXbeNnKqQflzQnk6/1bpltdexLpaLUbhEU2jSKT5ZY4rjNtpkIldINeLRInuq3JyOwGfKtv7XtSuZfZf0PYhWhX7AhJ7bs1kbKxsDaruhj4llTaIgcBWK8seSTjOc1Oivsm9TWV1oXSdrcjVDPFqcoiuLhRuaKIYwMeXc8VV6TbRJZNsUCRQdig5AB7Nn+LIHf6VvOium7fWrPWdPZma0WwaeKNmJ2spxkA5I7jjNc66GiebWksTJ7iyyqFb+6EJI/EVfBPJ1z2SQv9i1+JI1AOjtnPrhq5Z09o/UNvKfsljdLJCXRmXbtYFt3nXWvZxOtr091e+Nsi2AUDPxauXaHrmotEyR3d4ZZ/EZtjLtVQQMYbuefUU/pFcj2py3tiPFvcq+CwHukkDnBx24FaF4mPSVxco4fdwM98Dn+dZ26tr++WKF1mkcIYwzQRr97I5YSHtn0rR6hDNb2k8AkDp4Y3KvZWxzWRRQ9VRSL7MJ7h1yratIgYc4Phxnn8aoLBEe1JU/dkH0/dpW9utPtL/wBil5aLdp9vXVpnhhJOXAjjz8q5noV3I0bxLHmYHMqMH90gYJG1TwcDgjitroPhm76J05bzWboqAMabOc+uAP61zPSd0WrTAjBWQj8mrqXsx1y3ttRk1B2Q20VpKkzKTtG7AwCQMnjtiualVXqS92glDKxAHptaquiPspr/AGz6iCzlUkJOe5+8aeu7W40m8DK5K9wwPcfSo10M3UGPMf8A1GrG/wBxsGRGLgSuBx2zt/oaAvdVmW+6X+2gjxPG2uPjjOfr3pzWbrdD03qGMMbP7O5GOSjkD8iKhdOWt3fdM3llbxSzStIGSKNCzMQPID51cdS9P69adE9Ote6LqVltknDNcWrxgZZcZJHGaIgNYgF1o7ZQLIuTn+98awYJSUBh24rb20xktEWXcAqlT5nNY3U4xHdvt5UnikQw91Co/ifGhWjJ337BP3Nuh+UympCWczAKbZkBPLFlOPoDVxJDGo2W8bkf35Dlj9OwoLE+csmfpXxpxb8n6HBnguoL9yia0A72k7HPcoP5GmJYBn3oZVHnlDWjFvkjCAZ+f9ak2sEasWkafaPJXVf1zWKl7nZ5cXmH7mPa20+PJlS4yexVuP8A5aIQWTe6lyCTxhgw5rZznS2JVYbt3P8A06lc/wDgNRmht1HOwfDaDj/012W+uzxTlgb+l/qY/wCzRK2DKMqcEZp0QQ4yZI8f7wrX/ZbKVsK8angDnA/Q0q80jwds0UMU8OMe6wcg/gD+VW5/YxWB+H+xkBawscl0Ix6ioq6f742sCc+tap7exLlXsoSfMEEGiXT9OJ5sEH+6x/rS5lS0/wB/2M2bQkFZkD+WfSlwaQ2fERGRR5sMk/IVopNMsSP/AHSQE/4gcUIdKtnYhUlX/eI/kRUU5+xXj07/AKn+n/pUppLOvJ2cefJ+ppuTTDHnBVj5kVfjTYE4R2Jz3Ejj+dG+mo5HiySKB6ysR+tT1J+xPSwP+t/p/wCmXaxCHe5AA8zxUSSCS9kMFqSF/ib1rYto9oGyiRz48y2f1zTotFRMLAVHoMViayZOG6R69Nn02l+eMd0vF9L/AGOa9X2kWldPzEKfEkIQOfPPf8q5ixy3Haul+2e7VHtNOXIODIwz9BXM884FfT00VGHB8bV5pZsrlN2x/wD+HkTOWwJF48x3/ImmkO4Y75P50E3cZ4zlfxFCxyZYxjOWB+tdzzHQLG3jsekGkbu6jnHHfJ+ucVz4NuvCSc+9k/Guq9ZRmy6DtbVQAxIdyOCfLmuUWw3TkmsxNMsAd4cntup7S4TPqCJxlmAFNou2IZH3jmrnoS0+269HGOTnIo+h5N37T8ab0ZYaerDLR734759PwrF+z1XMkm0gbhtBI7ZrQ+2y4DXkduP+SRUx6YGKo/Z0hMsjCHxdsZPvNtVfiTWa4F8k/UrqObUGF6hU/d8eMANj4+TfWqi50chhcWEixOhyJYgdjf7yd1PxGR8qmT3qG3jacwJ4nvIApeTGe+O34mnoJHRTI+9RvwNxBJwFPlwPvdqdGiRoXWmq6fe2y60DPak7CzHdGwPl6V0DrLRNC0vVOmL3Sg8UOrRS3DRg5VdrIFwPLJJzXH+pH3xXDINqt4LMB23bnGceuPOuj9S3wurLohI/EJt7F0II7fvU5qNBMtvYhCP9O5JpMqtvp91JjHb99N+FZLodZrvr+TK5LXE7DnnOF/rW59izTW15rV2kfjyJZPDHGV5ZnklIH55rFdI6X1LpvU8rx6bNLqCyS7o2hdgS5BBBUfCngtcmj9oiFdd02HeGJALAHzM0QxTn9ofUTP1Zpdgm3FlbqGOOx8Mmpul9HdY691XZ3nUlvHp9pE6ySSFNipErBzwSSSdo8hWK671611/qjWb2zUyGa5ZYOOybWVfqSRVTD7NP0FZMPaN0PEsihgLPC4wf9jK2fTyrNe3S3Sy9p9xaRsuY4ZmkIOcko2auOj7xrP2gaFemQP8AYmjyzdlWK3cN+BYD60z11L0zrPUd9r13qEkVyzlk2Nz6EfUUsPwZ1mt5dPieKVD7o4BziotjGsl3JAZUUqu/ae+AR/Wj6m1TQLeGH9mpJPKy5cSTMwz+NV3TcN3cM77FWQxyucccbo6eDK7N/wC3SNYPZv7PZQRj9nxhj/d4B5rMWch8EFwDJ4k2V8xulc/nnP1rUe1/VdLuPZh0to80yi7tbZC6497kDj8K5vM9nZxQ+Dqly6qwDRhyML8KVYvk7H7NZvsekdQX6v4Yh0tlYEYILPx+QrlXsxUzdRxSKM75pzyfLw/+NSL3qxrLQrjp3RUdheEGVzy8jdu/yp/2dWMmkxvqzyLttQ4LHGHlbACj1AxyavSoduzoPQc5PR/WMAjLytbDBVeyhnzXKulEd9iqT92RuB2HiL/Sulez8X50fqGWKVLc3cBtw8nA3MCT+tY7pjpbW7VjH9nkE8G8CWO7RVYMwOMFG86zfBX2Xx8MIB73OCfLNOwXEM9jdwqDujQsfU58/lwKialp3UdlEJJ2DAn3T+7Yj542/pVD09LNJqt3FKWw9m/B97sxHPlj3aKgTeo7owezqSWFgtxb61Ky4POxo0Bz9RVF0LNLpOuJqrTbyHX7QpjwrKcZwc54B9MVZ9UQEezSW7UAMNYmif8AxqY4yD9CDVVbw7tNky4C+MyFgPLw0zV8Ef1A66guND6m1LR7VxBYXbG5jBHCKeSB60zDpMdparqEzsEeMNEZBh5SVwDtBIVefiTV11ykuq9D6R1GEBuLFvslxx/EnHPzxn61SNcPd9NQBSWFswj5/uHlPwHH0qrkj4MhMu+9tox3JAH/AIjV5p+mX971BZ6Xpblri9uFiiPIG4tjn4DzNUM/u3sDf4s/+qugewrUDp/ti0OO+wLea5dAsg4DvG6oR6Hcy/jVIeq+kenNC9n3RN1NDbtI0MJnvLpYt005VcscDJ8uFHA/OrjQdb0rqfo3TdW0yZbmyud/3hyOwKsvkfIipmp6haaZod3qF7L4NtbQtLM20kBVGScDny8q557LbG6v4l6u0y3k0Tp6+lmaDTivNxkriYjsmcEgD19OTCmV9tHs+0vSJo9f06Fbaxu5PDuIUGFikIJBUeSnnjsDj1rzj1NbmC+dPLPB9a9me3aa2i9l18sjDfNLAkQP97xA3H0Vq8hdYREGJmOSeAaLsGWxQqb9k/6RaFbMHqoWpAww/OgtsTwFH41cvaxM2TkH4GiNoNvCsf8AtCvltH04uika3cHmPPpSjY+6TcBj6KDj/wC9XcdqI3B37j6Edqfjt4TgtatOw/vscfgKm2jbyGeNuSuxImC+gQ1Hks9j5CyH4shFaaWHdIfCi8JvNEVuPzpJiuc8XMin/eYVo5GWEIL8cfNcU6keDw4B9Qau5bedWy7Pzzkk8/GktHJ5sT9aEKp4/GH71RJ8W5NElsF7D5D0q0MDn7w/Kj8AEYwv4Co0x2VbQsT5YojalvdTIHmatTCRwq4HypQiUDGzj5UpltFSLcKMKp+dARPnsat1hjx9wE/M0pbeLGTG5z6Pj+VSgU7I7cP72B5gGk/Z128oKuWhgx7scy/Nwf5VB1d47HSrq9JIFvC0hz8ATVSsXR5w9pN6L7rW/wBjbo4ZPCTnyXg/nmsyuC+PPOKeaV5rie4lbc7sWYnzJOTSLRTJKSACc4Hzr6UVSo8EnbsfuVSKDYVy+4AH0x3/AKUWmqV1SGMjtKD+dNXDq8u1Pup7o/rUizyuqQSADcwXHzqg6b7WJFXTrRYnLxSJ7vlg7Rn8ya5XYqPtOG7DJNdP65iee0itmHuWlqpY+QdiScVy+MlZJPjxUj0H2Tlbep9APwrf+xKwE/UkMjY2g+9n0rAQAFfD8zgV2L2P20en2F3qbhf3EZKA9yccGsy6NLsw3tZuTcdSXIZtxEjZPqc8mh0UZVsZEiJG4YYA4389jVX11J4utzPnO5y2fnU/pGWFLOSRsh1GVHxq+CLsobicwalb+P8Ad8MbQfTceK1Gt6vYy3EU1hbwEMis0UrHCyBQCQQRkEAcVV65b22oTM3uLI7FmUYXB/vLnjnzHnVXBpUeV3TSt3xhlX+ZNTstkxp5NQkja4nt44vFDNFGoUcevmfqa20+onUbmzmijCWNjFshOOWG5Sz/ACyoA+tY6DTLOI4is4pm/vyzMw/AYrWaNCf2bqNxcASMfDTI90ceQA4wOBioyourbVb3pbV5BCXWGUjIP/KKMlWU/wB4biCPPuK0b+1W9tJGMFoFkbBeWQCNm4+JzWZ32Z0+3mkmM0boA8Mo3qD2I5qdZWVu2nNLaaVZ6fAMFrl48M2PP1qFIPVHXPUPUDlEmeCJ02lISzAk8dwOfxrOabanSozGsZa/cEQqwx4bHgyN6HHYeQqXfazJ+0pbTQHaeQj371194Dz2Dso+PeouqMmk6X4firLe3PcYJZR8T6mtGbDtVmlRo7aaVw8XhyFJljwucnnaTyQMmoUmhWhJ32cDA87pbyRj+AxT2jQSiDMsojixkjPel3FxZiQrE3wJPnUFiIOnbXAdLbTCfLcspP5yU5Npk1rKsrXVvKhVoxEiFFAbBPY5OcDz8qQLxFBSPnjGaNpCE3O/nTkWCe3sHkLXmnWNw4AALCZs/Xxai3EGlsx8PS7FDjt4chwfrIacnlD4KHJX4VUy3kilh51UhuJki2iTbFgihB7tEhVypHK5LHGfhV5fX4m0y0s7ZktLaBdzLj+I+Y4Pl61l4Wkur3xJzhd2CfQVc3F1p5VYUZiFHLGjAu6mlktI7P8AaV59nUlgFulxk9+6DnPxpq0t7yBd9pq+opg8jKNx/wCIU5bJA4PYjyq8ttCimtlc5XcODipZbKG5m1ORd7XtxcIDyGjPP4E0izvzZ30sqQXBMls0RAUjlnJwM9+9auXR4LWKORZUJPBCnBFQdet7Q6cqIVaUMOT6YoQp+pNVEnRttoKwXae+9xPI8ZCmVzk4OOwGB9KPQ41m0W8OFeRJEvEA7NEVCOP+yRg1Ft7Vo5Rs3wnJO6JyhP4Vquj9KuLzUYphcrMkWf8AaOvIYFSGPcg+fNVuh2U2h7JotW0S6Y+FJELqNc+7vX3ST8xj61mOn1aO/n0yX3PEDRqD23feT8wR9atLuKS01W9S3uriMoTFJsCsCVJ4+Wagx26vefaWuwMjazeGVZT3DcZ5BwfpQGUvve1JEAOd5GP+1Qkmnh1KGdZHjmjmDI4OGUgjBHpipnV0KpqP2qPb+9AkJUjBbPvYx5Z/WoOo3q391FKI2R8APls5P6/jWjNHrb2f+2fQtQ6ct4OrLlNN1AIEeaRcQT/HIGFJ8wePj5Vt+o/aJ0Po3RVpqEvUOnPbiR1j+zSCUsQB7oCZ/wAnyrxX1I3h2FtECPuYPNXmunf7JdAVe3264Bx67Y6IG26/9pE3XN/F9mie10q2P+rQufecnu744z6AZx9TXO+uJg8iKByuM44prSW8OAR9nUd/OoGu3TTXCbyDyPrRdhkfwn9PzoVrvA1P/wDjU/8AJWhU3A6ZD1V1tE2ZbDT7gDvmAg/jmpJ9oPUURxN0/bk/4GYVxtPar1YMeJPayY7ZhA/SpUHta11GzLY6fKfUoQf1rn6ZtTZ1+H2lzDC3nTdwMdzFN/UVPh9pWghAZdM1WN/gwOK40vtcuypEuh2bEjuHYUE9qNszZn6djP8AuS4/lU9Jexr1GdpT2kdLK27ZqkT+R8EEj8DT/wD+IvSk/Muo3St5mS1bP4jNcUX2j6C3+26enHriZT/Klwde9JFmM2lXyZ7bQrfzFT0l7D1Wdwh656UnAj/byqo7CSGQAfiMCrG21bpm65i6m0gE9g86qfzxXBo+sOhJQS4vofgbcH9GpQ6j6EmOP2lJED5vav8AyBqeki+qz0LDBBPzbahYz/8AVTBs/hUj9l3jp+7Ebc+b15m1+bpDU9Ke20/qC0inZ1w8ySIMZ5/hrJnRLxW3WnU2jnHbZqIQ/nir6SHq/Y9gNpl4vLWoA9Qwpr7HcA/7BvpzXnDo+DWbaxlFx1Qiyl8oItWDcY+DVqILjqqLBtupL1vldl/1JrLxl9X7HaktphnNs5J+FAQTfdNvPj4Ka5HHrXtAhbjW7gr5blQ/qKTP1x17AyIL9GOOd0Cmp6ZfUR114W52wPn4g1jPbRdjTvZ5qRKIrzhYFxkHLHn8gay6+0jrqIe+LOT5w9/zrKe1brfXNf0K30/VLa2iQTbwYlIJIHn+NI4uUJZE0cwUkK3xqXbv4Fozjh3G1T6Z7/lUYDPHrSrpj+7j490Zr1o87ER9ifSrPToyZbWXyil2sccY7j9DVZECSQPOtF0/Zm7U2427p4yEJOPfTkD5kcfWqyI3mqSvd9LrcOrbpA28k8lRjb+XFckl4umA7E1v4dTiXQWWRzgRlNpPnWEnjJvGHpWImmT9JXxb5R5ZrtOjBbLouZcqniEbjnk8GuS9MW4F4jkgjcM12nqhI7Hoy12FsyR5wfunJxwazLs0jhvUEni6nKwyRuOKvOkbV/BlYkBTGc5rO6oW+1Mx7k5q/wCk541tpxMx95ML881p9GUR9Q8GGfEgDBvPNQ7hDEfEhG1SPKh1CkgkbeSWU1BsL0iJoZTwe2aoLvQpAJVVua2GlWl3cW0kSgruJZd471gtHJ+2KdxGDkfGuiwTu1sku0jAx9azIIu+i4tIsNOnn1a1+0SWwLqGPY/D51jequsNR1y4MFnGsEAUJhBgECm+qNWNtprgOS8nu4B4rPaZcSLambBC5xwMknyAHmaJC7LvSrmDp61edpEe6ZQGLLkID8PM+gq71DQ9ZFpb6neaJdRLcIHRpJI1dlPYlTyPlT+haANBii6i6nsgbp23WFjIQwiHfxH9W+FTOouqbjVY3DMcqMgk1PJrpFLb6bdXsLJbaLM5j+9iVP61S3VvNFI8Z0i5SReWJdBV50v1BPp91IVG9mOcH1qL+2JbnXZzLljI5Jycd6IjZVxI5hY/s6bxT9weLHg/PkVGknfx0hvg1oHOA7bWQHyzg8D41da+9gs6G3hmRinbHGayeoh5vEUxnBHBbyqoWWMrz2sskLbopUJV17YIquL+JNErnPvg0uwu5NXQWUhDahbx7YmPe4jH8B9WA7eo49KiAlJVI7960iE57oPL4cA486tLDTGlCmWNsNzkCq7p6zM86yMQiluWPYVfz6j4sEVjYrIysdn7se/O2fur8PU+VZbCK6VPAYmAhVDFd5faGOOw9T8ql6dq1xGQhu1wvYC5jJ7jjBINde6L6Fg6Z0qPXupURdQmj/1e38raM+WPU1JKdKaxcwrc6XayZPvkqMmpZqjk9xq9/MocWl5Io93McRfj5rkVDudRjijUSGaLdkOssLrjHmcjiuna90F0qmsbYdOVIZSWG3jaKrNZ9nOlpB4+m6te2477BM2P1pZDBrqOnOfClurZQfNZB6d8E1oelNSNjf8A+pxMrAZCxtuEgI4IPbPnSLjpG5ihMsWu3zH+7JJu5+tY+/8AHsL8W88iI5/2VwEVSG9GIAyp7c9qcMDeq3s8fUV1LuYCeUs4Pnz51dzRwzWqyvCNxAO9e4qh1BvtRF0VZZUfZKh7qw7g1sL4C56O8RT+8XtnvVZDnuvXUTX7CZfFiIAK55A+BquWzsvtUMlvcq6O4ARhhlPxFFqZ3sWzk0rp2EyaxbAjOHDEfKt0QldYhV1AQxlSF4908Vq7S0k1D2bwWWOYLwzKT8Vwf0FY/qV0bW3VBgB8V0ToCdYun7h5mHhxKWwTiowZfWVi0izCkq105wADnA9ap7XT5ZJIJ5yQ88oVFxyeeat7G0fXtde8lB8EybYx/ePwqxt8X3WiRWkUYgscqgPZmHGT9aA0/wCzNV9Iv/NT/wD6oU9+ybz1X8G/pQrmao4Pg+lDaa1b9KXG7AbnGe1Mnpi5JwCCflWt8Q4MzWKGK0svS14gPKH5Uwem789owecU3om1lBg0CDV02gX4OBFTZ0S/H/IN8Ku5DaypAoYqzOj3w4Nu/wCFE2l3gODbvn5VdyFMrsUVWB065HBhcfSm3sp1ODE/4VLRKIgFGCR2JFSWtJR95GH0pJt3H8J/CrYqgkurqP7lxMv+65FaX2bz3GodX21pd6lcrEyt3kZgTjjjNZkwsBjBqX00l0OobRLWbwJnkCLJg+6Tx5VjJzB0dMTW9WegD0xp7bS2oXvHchZP5LWE9sGj22n2VjNbXtxPukZSsu7jj4gVbx9M9bgYXqDTyvq7SAf/ACmsp1pBqkd2LHV761uXhAYfZySoz8wOf618vSubyL57R9TVRxxxv5KZkLVGckkcD1puU75z6VOkTwrdm4HpVdH3Jr7CPjMkWqEzKorR6LKbcMqgGWNhKgI53L5fUZH1qn0mPfdZx8ql3M5ttWFxH/C6t+FGVFprRiW7CQhVtrsC4QDtsPl88gj6VmpnEl5K4GAX4FXGtkeCQqj902+Ig8GJ+cD5H+dZ5G98fPNRdBmt6Nh8a7jBGQrZx611X2izyRaFZ2jjaLeBcA9yCawvsctItQ1gRBgzg/crX+2WZoisRILKmG9Qaw+zS6ONa1M0t8zYA+Qq36Zm8MSAIGbbwT5Vnbly824+taPpBxGWlZQ2O4PYj0rb6MoZ1suZj4mCSOazso2ucVea5deLO77QpzjAHaqJjucmiDL/AKdxJKvPKjNbNrtIdCZi53buCe3xrFdMkFiMe9Vj1JcbbNLeMnDcmo+y+Crvrr9o30cW4hN+0cZ71uekL/SbPqG6SSGIS2DeFao/ITHBf/fJ/CsHott4uqWkYON0yA4+LComs3cjdS6ndI7K0tzI2R8WNWrCdI6N7QupXvbpMsNyjJwRjNZS91jw4VcHkj8ay9xczyZLS7jU3TrSe8WJthlZjtjQ/dAHdmPkBSqJ2OW+vXCzPLnBJ8qSmuTG6MvIyeTV4llZwKEc3MjbcExsiru9QCh4+FLisrYuSwuihHADoD+Oylihdj1W0zRW4iRyePeXP1qb1TPFHYxNHEF45HrUePSIpZdp92J8qhcAyQtglWDADcMjBBHnTes6bcrolrf3Nxuilj3IG71EWjFySyx3S3ETMkituVlOCCPOtCLxdauoJljWO6liJuQvCs4ON4HkSO/xrN3jKGIU8VZ6EfDOcHJgHPzYmqyJmhguoEnktzxbW8LyOASPEIHC59MkV032Xz6Lo9gepL+FLq+fAtwQAkY+C1x5gVs78gZ/cAd/Vx/StH09LJNosEIdm8Mcrn7tZaNWdD6865l1VmnnmXLDIwf5VnenNbjV0meTBB7k1h+qpJInwc4I86hWlrOxVHe48R1ysEC7nx6nPAFKJZ2LVurrW5liK3OSp7/Cn7TWrS5BjNxnjz7GuMvpUyZcy6lEe/7y0yPxVj+lJ3X1shEWpqo7YkSRD/8ALU2ls7Dqd9AgVIZQ+TkkGue9Vhbm5kLHnHGaZ6e1K4jlWC82ktyjBsqw9Qab1p2lvH2qSvrVSpkZCsi7MsLAyXATai5/2yj+H/eA7fhW0stShbpOeByHURko2Pex6fDB71hr1CIQ/KsPeBB5FTtK1L7UjBwm+W3ZpMcAsCBuI9SO9WhZl7sgSSDvzmpPTE3h6xE2ccHB+OKh6j7ly6gg4PlTVlMYblJPQ81syP6hKZtVdz3L5rXz3yWfSTWsb/v7oooHw5rEpmS8J75arfUZTLfwQg+7CgFRhF+t0ukaBwf3gG2PB75qT0lF9g0Z9XkDhycEkcHPl+BFUlhbHWb3E0qQWVupLu5wDj+dSOoNXe9I07T1KW6KgwOFyqgFj+HJrJR7/Se6/wCek/8AEaFUP2W1/wD5Af8Aln+tCtUiWzsD2ex13RKxXv8AD8KXBZQBVZ195h61Pi8JWHi5O4YYDkn+Q/CnljxhgnuHg/AeWfKvnWfQorHsIyx8NBnPrRCwgK+II0OR2b+VWmxwS7kEKTx8KJFxAVMm4nPH+e1R88Fi9rtFc+mweBl7cZY5BHqO/H4U0+lWgKARfeAO7PareOICBWBChQe55zSokXYpKh2wM84C/SsKCOrzzff/AAikXRrYMUWMse/HP50J9Kh3DbESMAEkdquhJtLMGYMDyMdqN4tyhnOSBnGeKtGfUfsv0KA6BbsjudrAdsCmZOno2kwArg4zgdhWkYMGV2UcgD3RxilOtwmGjjGc8gfyrakzk0mZX/RxHIDGIjGB2zTTdKxtuCKjbTySK1c0UTJtxswccjtSo8EYMiDB/H6Vd7M7EYyTpJHRsxpk9sLxVVB0hLBrNrI0R8FZV3le+M104ooUbVwQfT/PxpkIAzeIhBHJ+Jo8jqiqCTsZOl6YFOyK4IH+In/6a5N1BJHNrV7MTiITsqKe5CnA/Suu3ckaWslyowUUsSew4zXDfFyGuJzksSQPrU0eHY27s3rM/qRSoj6pKpwgOPMiq9ARxRzu0kpOe5o34evpHzi40X3ZA58hRagu6QuOQaf0XBgJ8yMc1KvLRRbF/WpZoqopjPYrEz4aJjEfXY3b8CPzqrQYl2HuMinnUxM3BAbikTYdlnx977w9DVRll/7PNWk0Pq+0uw+xC4DemK2/tTv1u7mSfeWZzwfLFcskcqI5VI91gc+da/V7j7ZoUNwxyyqFNYa5s0nwZCTkk1c6NI2xYY+7GqZ+E+Jq30JlXAGfFPArTIiNq6sjuT51Wxg4zVjrsjfaCpOcVXxnPHxogXvTe3xwD3IOKn61BthkcsGwOKi6QVW3woUMxGGI5FO9S3LeEqMwJA8qz5L4G+kGV9dtiz7NsgOcdsc1TQLBNczCfcQzk7h8+9XHR6MbhpwBhVdsn4I1VmnrG7Mu07/LHarY8Ea/04QK0kcu5PRuDV500JBbxoFYhrVjwODmQf0o7fp2fUD7swVF7k9jWm6Ugs59PGlsUg1C1VliYn3bhN2cc9mH51GyxRASzlIyUPPbmpFvAV++wBFXCWxDNGSAw4IIxzUK7s54pQ2Qc9qliiPFL+8lZz7sULyHI/uqT/KqPqe8uG6f0+GQkhYFVBnjtV6YZr2WTTbSMSXlxEUbnCxIeC7nyAGfnVJ1rJEJxZwMjpbqIwR2OBjNVdh9GIl5Jz3rRaWPDilO3OEiUfPZn+dZy491iBWp09d9pdtgKFdRknnhAKrMhXBJguE2kM4jXg9/eJ/lWx0C08K3R4QGGOQwrGTSsumOyDlrhACR3wp/rWs0PUTAsYZCMgZ44rLKUnVoaTXbWF0CgyKD6d6vOn0G2eUDMkkz7mI5IBwPpVbqoN11LZzyECBZ03MewG4cmrfRoja27RSMPFjdg3z3GjKkTms5nQnnmmJLMqoMxwD2zV5ZzxKjpK/utggD4Z/rUC8H7RlAh4C8Y9aymGZ02lqstzCpbPiQyQgDhXZiGx8CBVl1JZW1peiDOSFG41AmlaKWOLI97UI1PwCqT/On+p8S6i0rSDv33ZrQZneoAFtjtPGM5qv0twkZOcAWo7+pc1M1kLJaShGztHf1qqRjFbS8nPgxD9TWkZKy5YvMx9TSWB25oL70lPTxhI81ogvSU3XCk9t1KlmJu5XzjceKVpn7uJpMds0ykY+9KeDyFXuagLOK4muofstovhQhR4hJ448zTlrEJlaG2VlgH+1l85OfL0FRYBuASZgkflGp7/OrexRhbTKhG0LkUZSJ4Nv/AP26fjQpjLepoUB3MLIHBkDdsEgcEfKpCvuTlA+ccfCmMlrcqzKcY49fwp9Czorkbd5/hY8GvmHvFhQFY7QA/C5JI45zjNFOrhMKCR/Fgc4p513iPa77VG4DAHkaeiXEaDergk5NQpEI9xAS20jkGkpAWRSOCMgnvUkiORipZW94lRnnH+RSSAvuGPjOcZzigGXUw+7IC5JONvHFDbgBA2A/r2xThDy3ZcRqu1dxAOAB2/z86jSxgTxyEF2fk49f6VQSZI2KiPhT3zuFE4jIyGOADyg+FNN4inLhzgkAgZBH1p63IIZpEjVADt45B+H4VCBNBtYAqm7nGPOiFtmRQT75xz5cU5IMt4wcDBxjzzUm2LNgxoBt8wM/OllojPEfsxycENu/4UnY+9QcjKkt8cdv51NdoWXYUw4Hr/Wo5lhaPORxwX86Apupx4GhXsoddot27+pGP51wjUJdp2DsBiuse07Xhb6YdMR1aSZQzDH3Vzx+NcdnJaQ5POa9uni0rZ5M8k3wEv3uaPOWo2GRkUScMMjjNeg4FrYSgRqp4q9kYPZKgY89vlWaZQhV0OU8/hUuG+aJAM5wMVGjSJl1YpPbll5Ze4AqjkQxyMrKdpGG/rVk18BiRXwfPFQ765M7bi3y4ogRJAVjZDzkZU+taPRM3fTtzHnmMbx8qzTMANucirjoyclp7Uvw8bLRhFXNkHHpU/Rpds24+XaoN1xK3zp/RsNeKp7Zo+gPdQLtnX4jt6VCgXGD61Y9UgCZdpyF4zVdbHIwe9PAL/SQfGhGPdB5qJ1PKJb3YnYnA+VTtJIUkt91VyT6VSXkxub95FGFB4+FTyDSdMy29sNk8nhQPG0cku3ITcpGfxxWanMljeNE6lWU5How8iPUGrnS5fDCl1ZoyMH5fKkaxp0EkOxZQYF5ikPJhJ/gJ/uk/hU8l7Qxa6tcLu2vwfKtb0pLpkUJk1OOK5jkBBjPcH1+HzrnYL2tyYZ0KOhwysO1WkOpARkKRRoJnS7uLoSWMsttqMUmM5S9kHP1JqpZumY5WPia2xQ8BNQIA+pBrFvrCqMZz8BUeLUWcEk4BPOKm0bjpU/UGkDTTZaPp6adEPelJkMkk7erseT+grnWqTCS5kk2/e7VDuNUyxWPtT9iUlh3MfeHOK0lRGyqvU2kcDJq+spStjeLwczEd/QCqKdjLdqvq4H51b2S7rc4IAadyfxowiXcyLHpFsh4AuXJHxCqK0Gn3Kz26HCg48jVHfQxS2zsg/dYHjAclfISL/MVE026ksLjwJcNjlWB4YeRFSim404wMZBciN1YbSCM8UtrG/RN8UFxdeGuBLDH4mY/IMMg5HkfSqKG6DoZFf6VoenurrvR3b7MSCy7Sfgay0VOhn7aYoQLyxlQjkM8MsfH4EUwNchZmhgeNDwF8Ml3b4AY5NX1n19qZnCyMrrzkMK0em9cw6Xa3t01lYyTsqmJ3gUtGw8wSOKULRT6d0TdWGjHqTqaBrRirfs6yb77sw5lkPy7CsJdxiaV8knnzNaPVetdT16Z2vJ3mBzyznzrJrdAXEitj7x860S7Iesw+DZy4OOPxqouSFgmGR/ya/glWPUVyGi2g8EYqp1E48ZQAB4uOB6ACqiMj2y7mzT96MRUrTYicHGaVqgwcVfJA48RaYeOWpVpaTPE8ka8IMsfPFJuWAhhiJx2zVnY3UcQaMTqI3ADDHHHagI0dluZSx901cWdv4FrOcBgE757VZW+nQXkcYt5EkGNxIxkVB6jeOw01reOTc7dyDmpZTN+IfU/jQqv3n+8aFaMnpAlYmVyGB4I58/L/IqVCRPKkLBVY5wW7fLtxUbxJIpNxALH3TjGB9adLuVaV2CBjj6fDPavln0h9Qskng7VLd8qR5+Q9fl8KVFDkhBxg9hgc/LvSMqnEZG9iORye2c0oSMUDNKobswB2+6P15P5GoAblW4YsPeOdx7H/wC9FNIu88kMOCR5fzoCGNdxLYB5XAPGfn8qiu6SMGdcEE898iiQY5NP7pjwBjkHJ97+pGabYRSDYpAOcuAOeTTbMAAgCbcnK7Tnnzz/AJ7UppUQbBgZOBgciqB+Zo/shLICMYOAMfjQgfIZUZZImA+794f1plAzSbFkJC+ZGR9PWnYcFhlxGgBGc0A+jllYkI4BAHPnntUoyKTgHZJjGc459M1BLxGRVAJyckgedPXbNEMKEVG/ungmoBucIWbOd4OCVAGfrVfql5DpWlXOoBCiQIXwxGCakpl7hAUVe65U7j+QrC+17UfC6fWzjZv9YmAPxA5rcI3KjMnSs53quoz6hcTX1w5Z5WLn+QqoGWbPrT9w3uhB2A5pgd6+ilSPAx5QSoo1Hegp2rSGYDkVQPCYx52tx6Uw0vORxSOTS4YfEbkcUIEXZuxoFZCcGrS2sCzKSpxn0qxfSTGCWXIzjmpZaM6tpcPnZGXx3x5UvRJWtNXQsMZYZroGnaVCdBuJSE3g4IPcisLrtqbO8hkAwCcVE7LQNWTwryRPRyKPR2VJ3kY8KvHzpWu5Nzvx94BvyFR7M4OfiK14HksNcQfZFcMN2feT0+NU6MVZT6VZ6k+bdQ3c96qwMsB8ahGaP7Ts0jGAHccnHlVRCGBIXzqXeNsto18sVGhyqDOdz9h8KFZZ2sU/hZj5+uKlx/a7YnfErrIMOrYII9DSLaBhAZZZ44I1GXZgWx9BT9vp1zdhXhtNUuY2ztdYPCRsf4mNRlSIFzZ2t4ERnjTYpCGVyrKB2Xdggj0zTP8Ao+jKDHPATuxgXkf88VqR0tc28Qnu7W0t1wTi4uS5/BBj86LTre0YoZI4ZFkDuuIdq7d20cfQnv51my0ZI9O3bHCW903yCsPyNHFodzEhLwXoT+I/ZycdvQ/GtVcmRXKW8ZRB2C81AmmnAxM78/w5qkI9jolu5mkmhgEUVu8pjI/eLjAXcc9yT2qVfW+kWemBorG4WYL3LDaT68U2jyRaPfspJaZok247+9nH5UjV7XUJrVBLaNbqB3KkUQfRkYfev09N9aTTrGQ2UEhUqCu/t3ySaoIkVL7bkkrn9K3Ol2fi6fCGlKLHEuR5ds1WREGKK5jkEkK8j4flVVfWvGzHhLu/dZOBEx/hJ/un8q3mg2M95IIl5hX+LHarGXT+lp7d49RuZLSdAVxIm5HPxI7VLNUcljvJ7VmhmVldThgakftfByHPbkVt7zSum42ZIOo7pFbAWFR4wHw57inbf2evqEcUtnrGlyxzA7PHtvDbj1xjFLQoxltqsZXLEUnU9cMkXhBj6d+MVp9S9m2t2kwiNhYy7sYeKZgKqU6S1C2vvCbTRHLjAkedZI4/jgc5+FLRCr0zUvCnUK+QaUpea4cqCSzHvWkj0O2MdrBIFM48aQyhACyhgo7fHP4UItFjgcHJOfjSw1TMnq0LpOkBIy7AfjUW+ZmXBwS0znt8atdVSMa5AioFCyDPPfBqpYM/2ZTgEqW/EmtIhY6TgRlABk1F1RCHXd3LYqw0+I52oVJHc1E1go12iqTwQOaIELUm/ehfTionveRp27O6cn400TQiJOn39zZzh4pWXHoal63fPdMrMxORk5qugXfIBil3XL7fSlAYzQo9tCoao9IqIlXk7cHcBjFOWiyShXY7wH4YrTcMaKqeLGQh4ye557c09jerCJTsX+/wvpXzj3EhwYzI67MH7rHny+FNbyAzSRnGR54BH1/Gmd7LHIJWcZwqkH3R+OPTypmSXA2AO4bnkDb+tSitkh1V0VgwJK5U5+PlTcKRNGFMZUOx3BX8h/OloyKUd2ZWPAUL5U2uSnhKn8ZIYNjJ8hnvVINXXgKqlC0ioPdVgBwfjmk2okEjMVAJ94BucDy+dOtHIGMciKoyRkAny4+lPJG5gASRdwOGyMZ+IoBaeHt3OxG4DsPlSmhUNsjAx2+73+NRYBJnwCsYZPMnj5VNdSxCnBGc7UbHPwzWWBaFY4uFO84yR2+uaZuHKXG1gACMjBx/9qc8HeVGJMqpJBOdx8s8/wBaiyRgPHI6O5GQQTnnnkVQKhACLhU3gZHOMj61g/bGDcaRZT4ISKcgZPqO35fnW+LlWBTdGGOwYbn4+XNYb2yTBNFt4AuA1ycc5GAtdMX1oxk+lnJnOKLj0oMRvGfSlgHsQcV9A8TGySe1EiO3ZTU1bXcBtYD4GpDRiIKMd6Ai29szYyOPOrWzhjjIOBzximo5QsRVRg+eaftGYe/96QnCD+dQtFqJPehiABb+LFXllbG7Z3LBV8jVLZJHZn7RcuuceZqNqPUV1JA8WnIUhA99+w/Gs1ZSz13U4rKM2qTrgYLMPX0rC65qP2siNVOA2QT3Jpi6kkkZZHcszE4zUdgTNg/w8VUqIWFy7TIsh/hUD8qRC4A+tKUf6ryKKyXfOg8gcmtEHtVyjKpPOBxUexQyTjz5pzWZGa6YNjI44p/SYyiGT4cVCib9yZwp7LRW5LyFz5cCo9xIXnY+ZNSYTtj4HH5mqQ0enmIdK6rJIm5hGAhJ7Hcv/Gp/TV/LJpEcfjsCMnknNZu0v5H0m5sdoET/AO0IHIGchvkD3+FN6FdtaXHgSsQAcEZ71ho1fBulme+t5bJyGYocHuagaeFASB/Ejmt4VhkRvIZJDD/Cc9/I1IsWtJJ451m8PH8ant8xVhPFYanJGYr1La8hXEc6jcGB7qw8wfSslRFs4fFcqnH+KoWtWTwOVkyT5EVsLfpfXY9Na+s73p24iiXcwFzJC/b0KkZ+tUn7J1u7cTNpcLBzzINRjKr658x5ULRn0t9ui3TswhYSwmNznJ5OcDz45+lO9WdSNdaVHai6e5ZVCl2XbVnf2mn2MObu+S61A8KIziKEegHme/vVktVht0DurcZ9a0jLM/aZ+0M7d9rfoa2sNz9r0u2ijLIsFiZJcDvtXtWPtgr3L4zjY/6GtB07KBbXKtkr9iaPHxYAD8zVZEaqFOoL9BZWIuJljCK624SJAxUEDJySeRzirbSvZr1Pq92IW06KJmPMkztJj59hUz2O3xt+ttSIO2MTFU3HIBX3QTn5V2fUNbvprXY0sUe77uDtrBs4T190xpnS0FrCmpSz3wdzcCNFSIBVJAAAyfex3NW/TaSPpls8UoUrbKJFznJPJPNRvbBpbyX63KuTbyQtHJIORExIIY/DIwfgaV0hcxXIjhX93NBEBMhPYj09R5g0fQTLG61GQRmERO7DjcDyBWVvLp/FkQxM+eMnvW6vYoHCtbONzcMM4P41htZt7u3llOw7Q2Cy81EGUlw0x1qKLODHYqAPTcxb+dMuLoyY3ZHbFTLK1+0atq0pWT9z4UYwMjITkZqsu2nheR0yVJyK0Rmev5Gj1c5wGQMT9AahxqXuIY+ciNV/nRXUjvfXTSZLeGR9SQKnQKp1ORtpAV9oHy4rRkuIbVYWESuoIHJJ71Q6ttF6ApyAav3djOuQMEVnNQbN62T2zVQZAkPvEikr71EeWNOQpk0A/EuyMvTGcsWp2ZjjYMUiQbEAxyeTVIN8UKRk0KhT0pZmOZyjyFZCQN7naBn1+HNOI24vFLMqYG4Z8+fI4+FNuqjlhHtA90D+LH60llX7OswLLEBgADgkn8q+Ye8fmVHGNoYHJUdgPUULRoHjkOACoAO0HABPPn/I1DEpW4Kq/iRKGLZJx8eKkWrc7QjbSucjgHv51QPL90O6BckqhK5B/Ic05bROrYLRZY7s/XFRpLsKixGJ0IbJ2g5PFCJ4HDsXbgD3eSfXnn+lASZAXkBeXAJwDn/PrSHhIJwVYjuQu4E+g9R9KELq6f7N2DEk4HYfjSomfxidwCHAVO+SRgUAhoFjDSAEnYWLZz9O9PQJwJt8h4+8DjBJFHcB1jKuI+RgL8flTc0YaVcxsq4ywGCMj/jUA5PEjTAcnA4yexpmaFEl3Aj7vkp4pcgURrKihlHfHcHHH6Ub7ZIgzK3ig8HOB3Oc/l+FCiWQe7tYZPCHHzrm/tsWZYNOaUAAvJjH0/oa6NIJFkAwrYXgkk5I+AFYD2ywPJolrcEe9HOd2PIEH+grph+tHPJ9LOYaf4LXGybsfP0qdKijhe3kfWqcEhgR3FSUumJG49hivejxMntIqngdqZuZC7Aj6Cm1kVlzmgZVUhiQcdhVA9Ch+87YHxqQl8ynw7SIvJ6gVEjimu3DNlE9B51o9Oght7MrtVD6jzqFGbXTZZts+qTnay5EaH8iareortJJFtbZBHCgxtXtU3U9SWK0dFb3vKsw0zEE/wATVEGSLWB72/jhiUnGFAqNLHtmlHmJCPwNbTobTktbRtSuThiD4Yxyaxe4sxb1JNVcgkRv+4INP6V7m6Q4I8x6iovZAB51JZWgtOeC1UhFnbxr1jjgmrJWaGwKj+L1quskLy7j5mpd/JgiMEYWoUhry+amr9zgeVRrdRuy1TEZWHYUZER7eV4LsSL5Ht6j0qXqNmPce3GVb3oc9/Up9PL4VFnjBk90irS0Pi2Zt5Y5Nuch1GSpHYijKiqtLt1bb4rKD3Gau7G+EC7gwzj171V3WmSyP4pR1dhlvDUMp+PfI+VRpbC5jABZxkZAMbDP5VHyKNHqHVt1LaC2hdo1B5APej03XLi3iz4jENksM8VlRbS5z4kRHxbH608qXA4wrj/C4pSBbalqCXku8HDVX3V5iMxD3iajNDcMf3cL8+eOKu+lunLzVbki3UkL/tLgjKR/L1NOEOSP05pV5qGopaQAePN7nPaMHuW+nlVpoyJDrj2SyLFHMTAHfspz7pPwyBmtV0raWun9TR28OBFGcszNyzBeST61j9RjKXbFTyWJ/OonZejRWF9caPrclxKjQCWdxPH5wzZ95D8M8g+ldG07VXvUiJKSg45B5+VYnX4YrvTrLX5UZ7fULcR3yp95ZE4Mg/xDhvjzULpzVJdLvks7qTxFyDFID7rr5MPgalWU7D9p0yewfTbuEN4/u81k7/oHWrCdb3Ro4rqBkIjIu2gkRM/dJGQw9Mjil3V7Bf3EbQylCO+GxVlqWp3VvYoi3DFWwO/ArJTK3Wm9aWsqtLo+oOCODHcRTL3+Kj9al6P0z1Z1HMLOcTaPYx/vLi6uYwu0Z/gQMdzfXFTD1HcqxtvHJGMgg/nVNpXU2pNd3EVzcuysxXlu4/lVFl31cmh9NWFvoehEsgDPc3TndJO5x7x/pXPbmWKSylbcAyscfGnNb1GCTVpBJKURBgZbNZu61C2SMqjSYYEADBOfKlEsqY18S+mYgAGSNSPm1WGmAyys5XO+Qn8TUOySRWZgPeVhI+RkKADjPxJq10uEiCPYfeBAx8a2QnZijDb1JYKQvNZC8bdcyn1rU6hGYbg+uOQaydwc3D8+dVEY2q805jFEKNcmqQNR72abmJLZp5xtHxqMxy1BYPpQoY+NCoU9IXwSyCmVkEo42khhj6edFayRykR+8685G8Dbxwfp/KmFEcjSN4aDBzyT/kUmBgplLSjwycbjhiP8nj6186j3ExIEQGMQkMwB8juH0x3/AK0pJpLaOUCDJHLZ3e75fDHemLO4MU4WVZS6c5B28Y4A88Ubs1xK7KNit5ZJI+PPlUopIYu8SYOw9zub4fHv2FGsKmc4ChuD73bGPhSIZYoyZJ33jkDByB8R6fOjWOORxtLBM4HGe57j+tAKCz7cqqKGJLEZOTn8hjikFvDRNm1CuW4HvE/Py+mKNZhHOwX39hI7HHPnihEAc7wBg4O5s7TQiFRMplXfJ2JILEHBx58YxSlnJYKQ4G7fuxwBn8+TS7lIFZSVLRy9sjg88YNJa1ZmDReJ3beQMjHcc+XAqFHINzMY89h7pH9KTh1YpMocldsbHIKn+fypECmOUSAMxA7A4A+Y+GKTcSFygQlif4QeQaAVLujzti3sCSrFsfh/9/WqXq6xOrdP3dmyneYzImTzuHIq9tF8MF3hXIBGWAYgHz5qNGFcEZV4ySSCOSTjv5/SqnTsj54PODLgkeYpHnV/13pEmjdS3NuUKxSN4sXHBU/05H0qhIya+jF2rPE1ToMMR8qdtoWmkAHNIjjaRwijPrV9YW0MEe6U+Wa1ZKJ2mpFDFtuU2AjhscGoOqX6IDFG2740xqOplo/BRjs781Su7SN3qIC5ZHnfGeByae0e1N3fouPdzTGAQI484P3j61f9NxiFi7Ln41GDXTS2Fn09cIVHjRwOEJPY4rmUIzjith1PchNMmUAqXAHeslB7oz5UigxxVDXEaeWc0rUZcnYD5UcBALSkfAVHwZbgVoiJlhtihLMKiyNvkLepqRdv4fuKfLmhpdo91cogGcnmgJOmWJnYNM4hhwSXPwq5s9AS9ikNpcDeq7grDGRTfVFxAlnZ6fBj90zbiPPtUuN/s0sG0Yyi5zWbLRmdRgmgcq4IIPep2gajLbyqpbKE8g9q33UXT9tf6W95aFGOzcwB7HHpXOhB4UuxgQQaJ2Hwai41RWdQLeIgee3yqJPqcGQBaIzDjtjNRFG6IDBz51O0LSnuLjxXU7FP4VHwUf0fT5r65WWWEwW685BPlzVlq2k6OSXlk8HyUugfORzzilanqNvYx/ZoXcEcd6zN7eyX1ysSlmGfxqLkEq56ft4DHPGkVxbOTh1LKDjuCM1oLX7TJpiNZiOKCP3Asfu4/ChraGy6esbJsrJs3sufX9KuOk4lfpltiqGRstk+frUZTNWNzdWszM0EbcnPPOMVQ6tOj3oIXYAMdq0d8gNxeyR52Rxk81myiXN6m3jOBj1NaRDdrd6Zb9LR6ekxZw6vzxg7cHANZG6tU8MwvMipES9vKT7q5+9GT5A9x8a31xp1jcyRQzRD3oVIwfPH9ayOuaZPpFydhcR55Q8g1lMpXW19qsBAt/DmXtlJlJP0zUifqTWMrDcWdyIxznYcZp9dJtb2HxYre1bcOzAAj61BvdBnhYvAjRMPKKVh+HNaIRpOoyt3JI7Mvu7V8sVDh6gxK0hJ58/Spix6giOr3N3j0dxIAfkwNMTQsf8AbS2+7d/HZR/yFAU1xd3N/duVJdn/ACFSNNtA8qIXYKT70oHOPRB/9VLnNvCTENk7sf8AZxxbFY+W4jkj4VZ6TbzC6i8fJfAzk/dUDgfAAeVUg5rMNvYWVnplugUy4eQ+ZHqT5mpCRh0WWH3yANyjvgedVd7Kb7XJX3lkiXYh9AKmWLmN3AJGR7p9OalFG9TkWNGJJLt69xWTc5mY/GtDrUokLscA/rWcJ941rwQWPjTsSHuKYzzTyvhOKCgpThjmo2eTTkrE9zSOBRhBc0KPNChT0MjMpyADGV2hfjgHj605BGJSeFjH96Zgqk+eP0phrtJpibcMkcjZMeewz8flT0ULIWe4fwFdMg98D4gc98V889iHFa3QyMQPHYAZAwAOM+lR5JFJ2xhdu/hB3bjzNKQxupjjnDleI0bz9e/alTRTO6W8p8MHBDnnPkTkeXFQodvCvjA7s7eZAx43DyqTKxW6Eigh9vOD7o9cDtj5UhmYFVeV3VUUAA8YB4z69qU8bSe8zYXcD7ww3by/OoAT+9FgxnHLFhzkUwlzHs3TnxHk+4QBnipLbIotnjGTcudpGNv4+fyzUWKS7ZIopBiNM7AQDt8+wweaoJ8KrcOsLo0YRfdBTvx2yPjxT1u5tnZY41kVNwKnhVU8ZGeKgSNLJKFcdiQAGwV8+/lRqVin8C5cSc8oxyo4z5fjUKPwGaFyyblU5JJPPofxzRRyvLdB3AB78KO1NLLaF2ljmDovvbZMjP4f54qSJ7fwnzKN6gbeO/0+tARp52YPtRgN/wDe7jy/nRwLJcSB1J7EZxkk9zSWcTq2A0ZTliG944I7Y7GlXTeKyMi++oK5U+Wc5PqfjQhmfaRoa67pAltRvvLYkr6lccj45rjBQhuQcjvXoWF5pN6zoP3YIG8+X8qwnX/SAljbWNOVfFb3pYFXlue6gefrXoxZK+VnHJC+Uc+tp1i7JQubySTgEgUyeCR2xTT88CvVZ52Jclz3NKijZ28NPqaSx2rgHk1MswI48+dCDtlbEPyvIqwWTwe/AqA10wzgjOO9Nb3lPfPFBY/rd148YGT3FQhgRj1NC6GNqk5OacjTLZI4T9aoCnYRxCMd6KyGGMh8qamO6TAp5yEh8MdzQCSDNPxWksDDpenNMy/v34XPpiq/QbEySqW91c8saZ1+9M90UXG1PdGKj5HQ1ZiS+1ONOWJetPLG11eOynhMAZ+FV/R9mBHcXsi8RxnaT6ngVaaSGRizJvUnv51GVGg0S8MLiEvtU8Pu9KjavpGm6hPNPBJ9nYuSvoc03aok10DG3OeRTtzE0UytMxUEY48vSs0aIWmabbQ3DJcXa8DketR9W1VIj9ntCFUcZA70zrjlJAc4xyCD3qkbdJJ4nrVSIKklkmmJYk1s/Z7oKNI2pXQHhp90HzNZ3S7EXNzFHGuWLAY9a6M5Ok6YkBUIHUZx3pIqM71AWutQIwWzxnNajTLGW30uBbKTcWGWXHOR3zVHpsTterO6qUPr6/CthA0FtarvVkycjHcfCsMGI6isntYbliWBdcuF7ZJ7VjtMbZqaYPZgQa3vWF3JcW824I24gAjyA7VhNPQnVFGM81pdA6jcyxi/iaQFSsCEAfACmOr4UubPciKqt2A9aY1eQh7SR1yqxovf4cZp2+dWsVErMOM8VEDF28hhxEMq27getXYvlhhVyoU7cYPPNUd4A154g454qHq+pYhEWQTWqIFfas6TMVOBnyqgvdQnnkPvkfWmbucu3Bp7RbJru5G7hQfPzrXRks9AscKb2bJI+7mrS8lSC2uL5yd7DCYNGwKskCdh6Cqzqi4SS6h0+NxsUjcR+dTsvQ1pahLYOxG6T3vxqXG4VSMg0x4REW5SODjA9KIOuCx8qeSldqUhd3OcVV9s1LumyzHNQwea0ZsVjzpz+Ck/w0TnioXsQ2TREGj+VA9qATihQ5oUKd6juFZMiKLxE5HONxz8Pnny7UiG5cMHlU4JK8EHjt2BpEjxyfvJFZTjJC5yvPGT508iJJEvhkiMH04OPPOf5edeCj2E2Z1iZHt4cQr28MgMSfPGfxo4ZPtURdlKMThQW7c/Pj/jTUBZ497vjB2rGw+8MHPbgdvzp6FwQgt1jwrNll4yeDg/1+FQEzxFKbGkG8AAb+PzpQZgA5G2InzOTx6f5FMtIkSiXwwGZjnkHOOM+vnR3hkTwpEkClwcxnI2jnknHwrJQXE8tyEDXIJUCMITkqO/HoPhTGLpoCrFCSRjH3gMY/SnGIiIVGjBJ95t+ByO4Pnz8qOJg0gcK/ugEseeR24rRAeG0jC3nVIwAcZOQCewIH6+VFeRx4Phsku3ALr8/Xzo7sOZmcxyIrnvjkD4cUmNBHKkEoz7w7nlh9cc1AHeIjkOrpGNvkNvHb580/DBbO0K+82PecDjJPbnz/WkykoGV4nZSCMkduf6mlQRyF8xyucDBAUAg/8AChRid41u9qqseDnBzyMeQ+lKm8O6i3EKkqr7pwANvJP6ilhIlZxJcKsiNlkcfP8AOmdpR2uG5hPCbeMnvx+NQgEhkeJd3uRxqCFI79vMfOi8fxG3bnjOSFGc/D9adi25ClvEC4LKxI+Yz/SpsFjc3hle1t2kiRCzpGCCnA5JPxqoplL7o/Q74+Nc2JDnJLxNgnj0FV9x7OdCLZjN0Ap97Dd/xHzrXx2GoIGP2Scj+EY7EedPC2vYoowbFtx91CykAf4uO2K0ptdMm1eUeeOoLeC2126treN44oZSiqxyeOOabiV2XgcVo+vNLki6tvsQsNzB8EY5IzVfa6FdyFfFlEKtyNzeVe6LtHjkuSAturfean0VUgfw1y2PWrFdBslQNcausZ8QLgDJ2+bVHlh0S2Rsz3NxKJDjBCqV/XNUlFQkUkkwBBJ/SpskJjhwB9fWnpNSjYbIIEhQeSilm8tzbbHX3iPwoCliGXJqZZ27zz7iPdHOTTUUcaSZMgxT0l8Ui8KEkD1qkRM1HUhFB9mtzjH3jVVaQtPMowSWNMZZ38zW16F0P7XdCVx7ka7jxUbovZZyQLpvTkVttZZZ2yT6gVYaVYxiwhZmx4hzg9zUTUpEu9XW3XIjjG0Z9KuHiMUNs20mPdkfKubNEeJI7MuXj3YHGPOq6+lwDJG7MjDDBxyDVhqDIJZguSMcH4VR3Egdcb+1UhV6jK9xw4OflUNG8MA9iTVpc5cYUeXPrVXcL++2qOK0DRdIxv45uI0bxE5DCrS91C9vZ/Dl2q6AAjyIpPRyP+zrhxxtXg/GkDE9wyzRkyZxuz2+lY8gtrI6lMI4PsyBj90kc4Aq10221KSYwXc9vArABRJ/Fntg+tVNu+p2UQmEn2hMe7xyPUZp79qGdEjJkiKDLe7wPrRF8EXq+zt7ZZVikYuZfP0xWa6YtvF16EDkZNX+sET2wDqT7xYOGz5Diqvps+Fr0IBMZ2nnFXwQ1etfaXgkVpV93JGAMGs9eahK1kHcjK5BFXOu3UNuzQ+Mp3d81hNTuxukQPnny7UiisZubxiC351Q3twXc805eXOU2jNQCSxxzW0YbFwRtNKFA7mtjpNtFZ2J3DEn4VT6BZgnxG7/AMNXd1J76xj0wajKhSyeFayXLEbgD5+dZESNPfPOxzzVrr1x4cJhRuD3qqsYyAAfPmqkGW8coFuxI5pnkQcefNCTCrsBpuWTEeKFKy5/iNMxj1p25NNZwOKpkWxAFMs2TxRu2aQKhULTsaJ+9AHFETk0AM0KTihQp6DuIIra3SWZQfGUBULYYZ4yR2HP6UxGjRSFHkzFjgAnPl34oJJ+82yRFnyACWyQfTH86kRHarJI5zyRleFPkOOe9eA9iJMU4iG2OJCRjBIz5eefnTaSxKrEqNwPO30PemlAhciQiQhhuIJPqD8vKnzcqm6MfvDk5YIWPbvn+vrUAm4aS4A90/u1/djIwP6mkbLmNT4jby/ZTncR6ULaJZIjKJGaRc7hnAJqdatAyu0nDHGcDt8eT8+aDsr45U/dvMrb2I4B28D1GD5fGlTtJv8ACRiQTnc2ec8g8fSps6os2+Ab1K45OMAHv+VR7dYY3WV45XTBCqxwoPOOKAkp4syyOqDLsfeZxyB6CnbkLJFtZEMnBUsNwB7c/rUSJghKtMyhchQvvY+ZP1pyzE0kSSBfFRCeBnhcZJ5oEKKyyxlsl2x7oZwOO3A+v5UcTAKhCJ4Y4IDZ3Hk4ODx2ortHW4d5YY4twzGAxABzj09PxoRmSCI/vwjODuc/dGfTINAhx/AZgD4KS/IDJxwDSAWWVm2ktCDgd8H1xTMSicBldUwduR2H4j4etS5bifEUHuNGg2qRzgZLY9O5z9aFIyQGVmuEhZR4mDg7iPIVttNt1tLSGFQGIXLHPdj3rOdPRJd6gG8LCw5dsYwOf6itXbrjcXwwJyMViTNxQSEozF8NzkBfLNCMxzN4TRkd+/Y0JiEVj4LDjypq21OAMIZOOwGR55rimzq6OUe37T201rXVIRiG6YRSlR91wOOfiM/hXIpC8g3JcMfhmvVnVmh2vUnT91pdyFKzL7jdyjDkMPiDXlTXdKvtD1WfTrpCk0LFSCMZ+I+FfQ02TdGjw6jHtdojO0x+8zH5mmmB8zT8E6khJRtz5mnmtdxJRg1ek8xDBIHFFkk1JNtIBnacUhomHcGqBigeKe2EdhUiw0u5vJgiIeTyfSoUVoNhJe3KoiE811eztk0jSVto1H2iYDed3lULQ9Jh0a1tFiKPLMcuxHb4CpeoyK0xnkfLeQBrD5NdFbplsTqU0zhSEPIJqXqmsNIjBQuwYC4qvmukhjkVe8gzkmqe5u8JsA7nOaUA7++nnbG4qRx370xbKWfDSedQ38Rm3YOKcCsoBUHP6VohNcIsm1Sd1RbnaCeOc0ASQdxJJPFHGCZVV84zznzoDZdHIDpcmQxH3yo88UzbhBetMykKzHg+VXHT8Cw6fGYyyyPnjHlio89gzlpIwcr38q53yaJt1cRpaiOIrhRg/Wo1rcQ2cis6q8d4u05H3GH8uamwacJoCqoVfAJJ88022lSXVtLaSKV8MnbnsD86AYuLZJ7oRCBSVhbGPI5qvjsXsL+K7BSQxxFn3D7vetF039ktYmS+ZlmtkEcxJznJJBx6cisn1xrtm01wLPhWyqnz2+hqrkj4Rm9X1N5mdmOST61mrq5LMcGhc3JYnmoZJJrqlRi7AzFjzUqzg3OoxkmmYE3ECruxt/DUOVz60FFtYQhYcLgYFNSyYcHvtpSuFjyp5xVfqU4jtyc+8azRoqb+Vri8x358qmQRsABtxioNiu+R5T2FWQYLHkEg1oiA/wDtOfIVFuW5I8qcLHB5586jyng5pRGQ7hstTDPgVYadGk15h1DKFJwahakMXsoAAAPYVm+TQwhy+c06KaiHvU8BVIF5Uk96WaQ1QAz8aFJoVqwegbSaRihkAk8LOAMd/Pj8qRqniqSsix7w3vYUghTjvzUm38FLlZkhVUYlmRORkj8hx61EE4WNy5In3BBuGcjtn1FfPPZ9idpU9tapdJNaidWjKqMcRvnO4AD9ab8R3MbJLhTncAcH4jjFPRrutvtEssAKEYDEbpM8EbceXfJqPbhZHZHUqqAsQuQrZ8vypRWSVj+zpkbSXYb/AHjnHkP17U5dxwSAHL+6CypHnBHqecGmbaS4kLsgKrGMbguefr5+VJjyqiSZmBYEqmcAgDvwcmoBxLiZbYhER4y5XIbDZ9RS7Yid3jm2IwAHoPmT/SnX8HZCXgjdnIKlHGVHbkf570hJYVucLiKIHDHG7BGMEUAiQi1CrK6xw+ahe3w+JoxK0EBRrhWZvut2+PelK7XM3hQqzFkLRqh7j59+KYkVLu0cuylVdQqEDIzxkEd8UBIvJCxSRGE4b3QFYcEeZp4FZlJlcow95lP07Y86roV+wv4duiuZAQofnnt6/rTsSM4aBioKkFzgYznyx+tGETFEBhIZGVW97bwAe2M//aoqtCz5GSVb7viEgfTmlRboopD4aswzuQnexB+HbjHw703awrca3A0e+NXw828gk47kccCn5lo1HTltstiSrAzHczEntVy8RXmOXC+X9KRZ7Gg/dcgcDjtTkrsPdMQOBiuF2zvtaQm2Z0YrI28HzNPPb2sp3siMueMj4+tJiTkmRFxTc8AK5jZ0BbgA8VPJfBJZVXLKduOazfWXRmidXW6ftBJI7iMfu7iEgOo9D6j51opJgsar54/GmjLshIyUwD96rG10SSvs8ha5aLZ6pd2KuWEEzRqzdzg4zUaGWRONxyKs+qI2TqTUlcYYXL5H/aNVZHvKfjivqxdo+W+ywgviUCyAcedPG5ibuvIqr7UeeK0QtoLiBXDbQautP1KNMBdqjOT5VjwxHY0pZ3X+I0B1pLxLiO3kjO4xjmqq83NcGOJXAznmsVp+t3Nqfdc4rYdPdY2azK17bxlx2Yis1RbGbqxuHlVcNjPNSptAnaOLCcv2HnVxL1DpiJ4sCq0hOcnmof8ApX+8Lbhuxxx2NTkvAf8Ao48Vth8gk4YDypY6c8KLZJhSexJ71Cn6suAeZCd33sedQ5+qbho2jaVmU9gTSmOC9tulvfZGdNy57mpEWhaXFn7bKyowyHUj3T61i5Oo7kKCJSWHnnmoF1r13OfelOPyq7WSzpUesQ2sgs1kEkkKlElUYDqexqxu9TtLiOIELHNGfeI8648mpyjB3+8v3TTq9QTg5LZ9abS7jrWpa0iMuwRxqUGNvcnsarbrqqUCQAqqHjGOT9a5zJrUlztLMRt4HNMy38jA+8TTYNxotV6if94ythn4J9RjFY+/vHlY896bupyzcnNQySzetaqjPYCSTSkUk0AhqVbx8jIzQEmwhAdcgVdQnaCg4+HrVfEAMAcEU/vI586BDjMqsTziqXVpt7bB61Ou59qnaQc96qOZbnAGcUDJVmgVQvn51JkOePOm4gF8u1KjOWJ7/OqApfhUO5JAwKlynDdhmoF0+WNQhK0P3rmT4J/OoOor/rsuf71XOiW3hWxnb70g4+Aqpvxm8lP+I1zTtm2uCKq4NLHFEaLJraMh96Sw5pQoE0A3g+lCnMj4UKoO8zBWswgO1kIGOcEH60dvAvgs0bibK7mWNwVU/wBR6U3cSibfJDHECTwvZRk8nn5fOnFjQbVs2wvJZEHAx7xB9e3f4V4T1/ck2kNujm4kijulKkLtc+4Txg+h+FAY2BIGO4YDZO5iOfPy8uKTEZ1hklVY2LDIIOAMnBwO/nRQxNIC7yrgtwgRefjjtxjH1qFFKAilZJJGfOW5Hn+B/nQuJ4nkycsT7q7Y/u/XnFSyqwRSI/vMxzGVGfiflUNbQSOAI/CdV3biQF7Z/wA/8aFHWEUjeGIFdVT7uMY88fOpdmgjtS00WEkH7tGl5B9cHOO/HrxUWFJfByjMCjn94AVyfXNRrqVxOPFlMQaRXLMSQQe/J7D4+dQC4pby6mDwPPLIHLEKNzDB/lSrXE0EksaTB4jlh/CAPPNKjuoYlRkZ2Zxyij7pA/OoklyyBRKm4r76rg4Az3PrVRlkyC5D3ZI3PgjLEng9z+tLuzbm0VlXwgSRuOQW54yO3nUa18R1eOUOuRkIg+/nuwC/LzoNABYsY5MsGUHJycZOQOAP1pRbGJVl8ImGY7lJ3BSe3HOK0vRmnS/ZPtt0QzscAfAf1rJr4kkgtvfAlk2gYII+JH866PpkBgt4o49oVEAxmpN0jUOWSY5iHVQihceQxmpDyoACzLwOcUyxdEMuAcfnUZlB3SGHMjYz6n4V5z0FpHNHJwGbk+lN3shgjVmUyIDnco/z61H8TKD92U47VMglG3bg8nkCpdCiPLFEjB1Qk4yfU1HuZFK4kkCLn+Id/hT90SZt5yq9sYpoIj53ZI7jPlV3e5Ks8y+0hIo+ttVEP+zNwSPrzWcZSVyDXTPbx0+1hrses26ZtbxQrkfwSD1+Ywfxrmv8FfUxSUopo+dki4yaYleRxRnNG6HAYcUI5GRgQeR6jNdDAkKT50TKR3q1truwuSUv7cR5/wCVhXBH07U7cWEMcQkiuo5oGGRj7y/A+hoQpMcUE78U9cRhCSrArTMfHNCokxXEirjccU6tw3rUTmgD60ITDOc8kmmpJWPnTYNGfSrZKCLE+dJJo8UmpZaAWNKUBxwcN6etEqk+VORgKynHINB0IjOGp92AxTk8AWXI7MMiolyQHIDZqkoQ5Lvx5mp+n2isw398edQoBg7jU63mPiqDUKJuFVG4pcIwAfWo8z77knPAqZEP3dUiHlbBByKVPLlOTzUfJDYzxTVw5AxmlFsYu5ATT2lwl+QO/LNUWGJ7m4SCPlnbAya1Fvb/AGW1dDgFvd/Co2CnmJDkAdqKP7ucVMu4woDMcs2aje6h245oCNKcbnPpUW1ha5u0iHmck+g86cu5ckhe2as+n7UxxG4ce8/3flUnKkWEbZPICxhQMADAFZm65uZP941ppe3esxP/ALd/941zgbkMPwKSKXL5U3muhzFqRikMcmhSSKAVmhRYoVCnfISJsiON1ZyMnADKpPxP86eL5txErlUIIUbsHt6fzpmAxpNHC+8kN95VJ3n58cHtQHvSy+7kNICCOdo9M+nw5rxnrHbeMq67A0e0+G/ByfU8eWP1qREsKA5ZATk5bj5Y5qMsyOpJmliYgBQo4Yg87iR6UIprf7Y0ayRNKcLjuDjjP61ATN8axAABpQhI2EE4+Jz8KR9pWaIRqHZAuMgEZyec/LH60zbwfvPHkVyij3QTgnHp6jOKQwYyQBWMW/lc+mfM+VClgqzxQxrISQWZtyEZHnyvfHPcgUUdz4m6UrveOPyA7YIPJ/l61XvMk8kkuQADtIViVHqRnmliON4xGXaMHBJ5yf8AhnNKFijIlu29AC68t2GD2wPQCno1N0iCWRkkgAXhTwAfXtnntTLQLsh2+CACxJwRuI88VJtrtIjtV2imABHvdyO3B88470ZEQmIeNY4k3Sxt2wfeHp8PX0o9w8EW8ZQtkFiWC+VGs81q865ybgEf3s8g98eo70xdJl95XGMbgeC3P+fKgLjpq28W6zkvHB9zn3MkcnH4VrLYsoIwwz5+VVugaebe1VANokO4gnn/ADzU201WxutUvNOtpg81iwWbAIAJHl645B+IrlNpujtFUiYvibH3gEDG3HeiiCye6F8u/lj4U5JktkHy5pgHIJDnOfLtXKzoiW6ARgsQSRyaTFE0cgkDe5jJHrTZkZWCEbhjJbyFOxuJlO0YGcUAL1Vmg4dgfhUWJWiUhjuGfM/CpzxDBwCD5A5pnYUySu7Hl6ilA5x7eLtU6F8IoAZLqNR+Z/QVwVjkDFdm/tGvs0XTImGDJcswGe4C4/8AqFcWiORivo6b+WeHUfWSowGSmJFw2cU+hAiHIzSHAIr0HAaGQKWsnkVBz8cUoL7uSKQq4agJICtGQYkPHkeaiRHyqQAR2pqEI0pWRtgJ+9jtQBllxg0hmXyqxi0xJlyl1FnyB4pEljHFkNIrN6LzQlkEMKVuFLkgxytMlTnFQCzzRY5oYI7ijFUopeBmljn4UlaPPFUy0PPKDCAfvLxUFjufIpUrHOKSoqFHI/Kn1OMuPIU1HhRk+lGT7nfv3qkYUALNU5SduKj28eQCBxU2WPESyjHfDfP1oBlmwvyqLO+RTszYJzUVyZHCLyScCgRYdPqFna5YH3R7mB3PnV1e3CPIjZHAyarWaO3to0QgFBg4PeoFxdlnPpUopZ3conuI1UYA8qiXp4Y+dVwuZN2QfhRSSu45PFAxVrEbi8jhAyGbn5VrCAoCgYA4FVHTdvtDXLDvwtW8h5rjN2zpFUhqXkZrLzczP/vGtNIeDWak5lY/E1YCRHn4xTYBp248qQvArocwYpJ70ZpODmgHdv8Ah/WhVl4Df5IoVkp2pWi8FJ5HdX3YIQnnn8qKIiVlTxkUHIVyOAfj8h8KTIhnhmM06IkY24Azg5xnAx2p5482BjJLhT7jquAnPfk+f1rxnsGJxbtP4Fk0hUpj94uRkfH0/DzqTbRp4qRzZj3AEbYxjz75P1/rUNZYreDwhJnxHBdiO3yHpxUyPULGaFWdI0O7axDON/oTk4HPwqtMymORpHHFLDNI6NuypYdhj555PlxTNs08kRYqsscZ7kYyODgDJp6GD3yzxrKyjcCCeRnzPcj8O1CRHZco6eKxClMARhfMHzzWUaJKx2H2WXc5R0w9uAMbz5845HHb86Yvl+0AZny+AWQhtyn8OfxH1pTyZhAljTftwCp91R27efYUnUnhgWFLaTfkhpJiu3J77V9APjRAbEbLaRoskO6STGMe9g/p+OKZubdGKXG91QHavdj5fewuD609aSpJtClEbPvMw7fEeX41FLzLExG5o+c5PA/r+VUCn8SRUZItmxgCxGeD8M/HvindHt1vdZjhkBIjJkYsdwP+TURJZ4zhWeJHwZFVsBwDkA5zWn02ODStPEzkIWXxJHfHu55wT8BUboqVjXXPVdr0vo7zkf65MClqi+v94/AZ/Sucezfqyz03Ury+1H7QyzIV9xQxZsg+vz/Gsp11rUvUPU086sTEr+HCAcgKPP696j2aYGEJAAwB8K7Y8KSt9s4zytvjwd2b2i9MsqkXF0mBzui4/LNSLbrrpmZQX1ALnvugYH9K4YI3VEZgwV8lSV4Pyp5gY0JByT6VHggyrPNHfLTrDpmSNturwLzgZyD+dPxdRaK+Amq2S8+co+deekZhuB94A+XnTuS6kLkHtnvk+lT4dF+Ifsei/wBraZNHiPVbQt8JBmlJqNqyZNxC3lkOCe/avOZVmg8QkB0IVRnk96TFNMrEB2wvkDjNZ+GXua+IfsaH+0Xqa3WtabYoQfs8DSEj1dsfog/GuZrGzW6yoOV4OKka9M0uoOWdnx7uW5PFO9PBZmaF+3evXCG2KR5py3Ssho+e9OHtRXsXh35TGAxyMUpw0TbHGD5VsyBSDxRetHxjNIPNALU+ppqVQr5GMGnFx2NHKob8KASrLj3dyfLmlbsrj7QB65U0zyMUsEmhKHAo7G5T8DRtbsQPDmic+gOD+dJjJz2pbFWIyo4oAghhbbPGyn49qKQKD7valrKy5H34/NH5FNtGr8wEg+aMe3yoBOcGiZhSQ3OG4PoaGxmPFCjefepYPFFhVOActUmKBHV3EgLKM7CO/wAqEGR72AKcSMlgKXbRq6Eqffz92nU905Iog+CZa25CZNFcTJEGGcqwwR6Uw12VGM1CnmL+dCWJnkJyM01E2193mO1Fkk4oycfd5+lLLQuSYnkmmssxpaRs554+dOKqp8aATFDu78DzqZpNjJq2rRWNqpAPLHvhR3NRHlDe6CQnma0fQlvLHc/tBkKRuTEjk4BI5I/CsydI0uWTpYUt5nt4hhI3KKPgDimZe1LumBupWXIBckZ8uaYdq4o6sS/as2xy7H41oJGwpPwrO55+tbiYkNzd6azilzfepIwa6HMLNGpU8edJNEv3h86A1/2Uev5UKn5/wn8KFQp0C1kjtmeSPG5VAZV5JY8cYFHd3iR2okLNKzEjYy7QmPID0+lF9nWwlRpI3jWQFkC+6Tx7vbnj6ZqL1HvxFETkJncd+Q3btXjirZ6m6VlcqzTTFGV3lf7qoOeas+pOmOoOm0tY9c0fUdPNypa3a6hZN4HcDIxkZGR3GRUz2daP1H1H1bptp0zZ/adShlFwC5HhxiNgd7k9lBwPjnAyTXf/AO0/pPtG1jo+zvbzSdISw0wG4uzp9y88itjBch0QhAM9t3qeBmvSkcG+Tzlo128O6B13qvI2ggqfXPp5VcEr4YVrcRNJ77e98BgfD/jWdsFQIsjMPE3djzmry7ETLk5GMldshUH4HmuGSPJ2g+B4YZWLqCZDwARgfD9PKlXNtHPJbxtLEisQHUsE+6R2xjv8KjWc1q3MsXvqwwdhLfLnuaDTRDUYpmhBiBGxGABHPnnI/HNczYaZmP8AyJ3DaCUAGO+Tt4/GnLjEd/t2qoC+ecN5jAz2otQe4ntT7qsY2wuFG0DPYADB/wDtUKRpEtAWuGaRWOYuAyr8jnjt+FUFjoMDXmsC0ltxKze+xOcxhRk4I4HArE+1bqvUJtJh0yOd4raeWSRoSAHPP8Xqucgfz4q/fqn/AEPae8S1+1Ryo0MgmJUgkAgDHY8dvSuQXN1catqkl5dsWLHc3oB5AfCtYVJzvwZyyioJeRVlBsiDE4kk7fBf+NWKbI0IzzimEG5txA5/Kn1jJGcg5r1nlXA9F40wRGkYpGDtXPC554opGYttwQKMGOLb8fIUhcsxZWI+lYo0BgwC7WIx3Io1lkXkFRgY5Gc/jSRuX3c4DUCmAC2cEHyrQJMEp3bzGOxwBnHzogxyTsGFHf5+dN72ADAgjufjRT3G21lf+IKSB2xUBmL2QyXMjHuWNP6I5jvgM4yMVBzklj5mnbZ/CuI5fRhXRGCy1FvFjWUqQ8bY+Yp2eP7RbhiD7o4NPSooVkf7sp4J9MU3pjExtDJ3B2n6UopWurpjcpwexoA+lWFzEC+3Hu96hywMuTGCw9KAQvfIpZPHlTaHyIpec0Alhz2o1RthcD3RgE/OgPjSsY5oBKnijY5xSc80oDJ5oAmpBxThFNnOaEA0hICthwO2e4+tNk+QB+ppZBo0GTk0AUKBWBPepM0uY9vAI5BFMlgDgUDgrg0KEkgJyTsbzPkaU8k2MfeX1HNMsnNBQynIJFDLDLnOD3pEhxxTvivt5wfmM0SoGbcwA+AoUOBWVchiC3fFOKp3f7Q0a4pDuB2oUmQTLGDHOpniIIxnBUnzFQ7swoxEL+IueCRg/UUjex4zigsTSSKqIXdjgADJJoQsOk9Gl17W4LAOyI5y7KMkKO9dcv8AQBH0l4NhEng2zExsvJUr6tgZJ8+/fyqt9nnTcmjaRNf3tuTdTsqAq2fDUj7pHqc8+mK1MZD28phmnEbqS0YlYKT9DjtjnGa8mSdy4PVCFLk5A8uXJPmTSDJUFpzvJz50BOTXWjk5EiZztbnyqhzzVnLJ7jfKqomtJGG7ESHLUQBoOfeoA1syA0lTiRT5ZFKNKhUGeMHzYfrQG48eH/nR+BoVL2x/82v4UKzZTcyEpbK0gGH7hfvp8SCMedFe2k93E8gZnZpNihRnJ+Q+FAXaeHIqJuRlxxIBj+tCVdrqFLCcAfuxwSOe/pntXjXB63RC0DV9R6ev5LvT76/026ClBLbStE5GRlSVxxwMirrV/aJ15rNnJY6p1Tqc1o6lZYWuCqSKe4bGNwPofjVdczRNaK9zbwI7DwwAVznk9weO3HlTa29uIi626YDYDO27kg4+HlXZZDm4EOxELz+I6rsTBIz3J/Wrqf35VJSMxpGMYO4kd8n05NNSJcPPbxoikqoAdlAyO+D+P50jezAvGpDjC8EEDHoM85z+Vc5OzaVIOJUnmRpZG93HPcDHlTphVWidYhOA53Mi71Ujnk+XHrUZg/2eFrlcld3GSAOfQ1LxuV0+0vIjRb9rPtAPcj5+XHessqBetJEzSXHrlGbyHfmogtWutsFmBNJK/hxg5IYk57n8fQCllQzqQ7srglmY5GD8apOtdXk0HQXZIxDqeqI0UZHBitjwx+Bblfln1rMr6j2yqu2ZL2m65Hqeqrp1g4axsiUQqMCWQ/efHxwAPgBVPaQbFEWDxy5HrUWwXLGdgWbsgx3Pr9KsoFMURbdzXshBQioo8spbnY/IqIoGPj9KUCFO1uCe9RSWkcAuamomIiXO0eR9apBuQke9wD2AoleXPABpU7yzNvkZiFUKCT2A7CkxyNHEYh2J7kc1QPmTOfcjQNjtz+tLkZ3iVXk3EAAZ71D28dz8z5UbeIc9z8cfnSgSHBUYCA4GB5VXawzQ2DDG0vgH4j/Ip5XZSSx86rtflLpEvxJokGVZj/d5HY0Y+7RuTtHpikp2IrZks4pXurDv70Bz9DTkL5dZQ2N3ut8/Wq6wn+z3O5hlDww9RU51FvOy/eiccfEUKWJUPnOQaaKCMZ86RbP3Ut7w9fOlyk53bqIHbv7I8fsnbqnWH9o6aL432ZP2edX2fZTy3i58T3N/+zxnn72Kw3X9p0QfblqcnTMaN0aLweDsz4Y9wbtuefD8Xdjy248qxOA0ZOKetH2q4bOKAtfagenf2ha/sL7Lv2N9o+zY8Py29uM984+FWvWb9Ff6GRfsj7J9s9zwfDx4vcbvE8+2fveeKwV46yzktx5ZqMwUHAalEADzzTo7UwM59aPxAODQWO586S3PIpIcNSicUKD9aGcH4UDSGOeM0AAcmlCkpSloQMDJ5pJHNLHakk0KDGfShg0ZPHai3UIHnim8E0tj60ncBQobYFb72P6HFc3c+vXrQrbWXCCYe7JJjyJ4yOD+Fc6dmkkVE5JOB8a9JdHdPyaH0Xaxx3MT+6XDbBgu3Lrk+fl9K45pUqOmKNsfvYLRYAtzHEXc7lGQ2TwePMnsOKoLkOn2hphc2oMbKiSblG5e4OfMAgfLFaDUmP7NdWDbI1DlsjGSF+pGQRkVS69NDcafdT790xtzksRk4U8k+uABXmielnDCx3Zo93Pem88kUO4r2niFSMdp+VQ++afkb3T8qjA0Alu9GKJu9Fk1SB05a83kI/xj9aZzT2n838A/6Rf1oU6BuoUx9aFYBumBivPEVmJ9D2qbFe3O590hk4H3/e45OPlQoV5T1IjfapHnaVhGW3Mw9wYB207GTfeELhmbwIMIc+We1ChQqGpZXhuZmQnKgEZ5707Gih/AUBUcBzjg52g/hzQoVGUTOGuJUE0juOFAJ7D0FWLW8Jiu0dA+yTYhbuoUkDH4UKFAyHFbxXGr2tlID4cl2sBKnadpbB7fCuNdYahc6n1BdXN0wLeIVUKMKig4CgeQAFChTD/O/wBjOb+WPafBG0jqRxFFlefOnJRkIPI96FCvazzIKJQsq49af3NICjHgAnj50KFTyBncwhU7j50FAYnPpQoVSix95hjt2pJJoUKEYjHulsnIqq1s5lhB8l/nQoUXYZDm+5j4U3DyKFCtEF4BNWEI8bSm38mJhsPpmhQqATBIwCnPKtgfWp87fuwcDJNChVCEqx2UmZ3RNqsQG74oUKoKqcnxGGeM03GTvoUKGRbOwPBpFChUAEGXp6TvQoUNIbJOcZ86mw2sbiMktlkJOD6E0KFARGJUsAe1KQ5U/KhQoBQPFChQoTwIYnNK8qFChRqRjTLMSeTQoUIjQ+zyzgvesNOt7hd0ZlyR64GRXpp4wZLqOQmTwwNrMBn+H0FChXkz/UerD0UWqzE3loPCiGQJPuA88+XmPnVDrjlNLvXXjNtN7u44A3Nx37cDj4UKFco9nSRws96APehQr3nhYiT7rfKo4oUKFEmiNChREC9akaaM6jB/1g/WhQqlNrQoUKyD/9k=",
    postUrl:"https://www.instagram.com/p/DXfLiyJDCJr"
  },
  {
    id:4,
    athlete:"Paige Bueckers", handle:"@paigebueckers", sport:"Basketball · UConn", avatar:"PB", avatarColor:"#002868",
    brand:"Google Gemini", brandLogo:"G", brandColor:"#4285F4",
    platform:"instagram",
    caption:"letting Gemini guess my favorite food 🏀 @googlegemini Personal Intelligence actually slaps. #ad",
    timeAgo:"3w", likes:"39K", comments:"886", impressions:"899.8K", engRate:"4.33%",
    grad:["#000820","#001040"],
    tag:"#1 THIS WEEK", tagColor:"#FFB800",
    img:"data:image/png;base64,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",
    postUrl:"https://www.instagram.com/p/DX4e0E1NQRh"
  },
  {
    id:5,
    athlete:"Cavinder Twins", handle:"@TheCavinderTwins", sport:"Basketball · NIL", avatar:"CT", avatarColor:"#E91E8C",
    brand:"The Biostation", brandLogo:"b", brandColor:"#0066CC",
    platform:"youtube",
    caption:"7AM PRODUCTIVE DAY IN OUR LIFE | workouts, appointments & nutrition updates @thebiostation #ad",
    timeAgo:"2y", likes:"550", comments:"45", impressions:"20K", engRate:"2.75%",
    grad:["#000818","#001030"],
    tag:null,
    img:"data:image/png;base64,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",
    postUrl:"https://www.youtube.com/watch?v=e6rWI1EF0Oo"
  },
];const ATHLETES_LB = [
  { rank:1,name:"Travis Pastrana",sport:"Motorsports",avatar:"TP",color:"#00D100",impressions:"72.4M",engRate:"9.2%",collabs:4,change:"+18%",trending:true },
  { rank:2,name:"Livvy Dunne",sport:"Gymnastics · LSU",avatar:"LD",color:"#7B2FFF",impressions:"48.1M",engRate:"12.4%",collabs:6,change:"+31%",trending:true },
  { rank:3,name:"Paige Bueckers",sport:"Basketball · UConn",avatar:"PB",color:"#4285F4",impressions:"28.4M",engRate:"4.33%",collabs:5,change:"+21%",trending:true },
  { rank:4,name:"Paige Bueckers",sport:"Basketball · UConn",avatar:"PB",color:"#00C2FF",impressions:"22.7M",engRate:"6.1%",collabs:5,change:"-4%",trending:false,locked:true },
  { rank:5,name:"Oliver Solberg",sport:"Rally · Pro",avatar:"OS",color:"#00D100",impressions:"18.9M",engRate:"7.1%",collabs:4,change:"+22%",trending:true,locked:true },
];

const BRANDS_LB = [
  { rank:1,name:"Monster Energy",logo:"M",color:"#00D100",collabs:34,impressions:"142.8M",avgEng:"8.4%",change:"+12%" },
  { rank:2,name:"Gatorade",logo:"G",color:"#FF6600",collabs:28,impressions:"98.3M",avgEng:"6.9%",change:"+5%" },
  { rank:3,name:"Nike",logo:"N",color:"#111",colorAlt:"#FFF",collabs:22,impressions:"87.1M",avgEng:"7.2%",change:"+3%" },
  { rank:4,name:"Vuori",logo:"V",color:"#2D6A4F",collabs:19,impressions:"54.6M",avgEng:"11.8%",change:"+41%",trending:true,locked:true },
  { rank:5,name:"PRIME",logo:"P",color:"#00C2FF",collabs:16,impressions:"48.2M",avgEng:"9.1%",change:"+28%",locked:true },
];

const RISING_ATHLETES = [
  { name:"Livvy Dunne",    sport:"Gymnastics",  school:"LSU",      avatar:"LD", color:"#7B2FFF", followers:"4.2M", engRate:"12.4%", engVsAvg:"+6.1pts", collabs:6,  trend:[4,6,7,9,11,12.4], badge:"Breakout" },
  { name:"KJ Johnson",     sport:"Gymnastics",  school:"LSU",      avatar:"KJ", color:"#461D7C", followers:"280K", engRate:"10.2%", engVsAvg:"+4.9pts", collabs:2,  trend:[5,6,7,8,9.5,10.2], badge:"Rising" },
  { name:"Ice Brady",      sport:"Basketball",  school:"UConn",    avatar:"IB", color:"#002868", followers:"190K", engRate:"14.1%", engVsAvg:"+8.8pts", collabs:4,  trend:[3,5,7,10,12,14.1], badge:"Breakout" },
  { name:"Jalen Milroe",   sport:"Football",    school:"Alabama",  avatar:"JM", color:"#9E1B32", followers:"412K", engRate:"8.4%",  engVsAvg:"+3.1pts", collabs:3,  trend:[4,5,6,7,7.8,8.4], badge:"Rising",  locked:true },
  { name:"Makenna Myers",  sport:"Softball",    school:"Oregon",   avatar:"MM", color:"#007030", followers:"88K",  engRate:"11.2%", engVsAvg:"+5.9pts", collabs:4,  trend:[4,5,7,9,10.5,11.2],badge:"Rising",  locked:true },
];

const SPORT_BENCHMARKS = [
  { sport:"Gymnastics",  avgEng:"9.8%",  avgImpr:"14.2M", topBrand:"Vuori",        color:"#7B2FFF", athletes:847,  change:"+2.1pts" },
  { sport:"Football",    avgEng:"5.3%",  avgImpr:"8.9M",  topBrand:"Gatorade",     color:"#FF4D00", athletes:4210, change:"+0.4pts" },
  { sport:"Basketball",  avgEng:"6.8%",  avgImpr:"11.4M", topBrand:"Nike",         color:"#00C2FF", athletes:1832, change:"+1.2pts" },
  { sport:"Motorsports", avgEng:"8.9%",  avgImpr:"24.1M", topBrand:"Monster",      color:"#00D100", athletes:124,  change:"+0.8pts" },
  { sport:"Softball",    avgEng:"7.4%",  avgImpr:"4.8M",  topBrand:"Rawlings",     color:"#FFB800", athletes:1240, change:"+1.6pts", locked:true },
  { sport:"Soccer",      avgEng:"6.1%",  avgImpr:"3.2M",  topBrand:"Adidas",       color:"#FF6600", athletes:2100, change:"+0.3pts", locked:true },
];

const CONFERENCE_RANKINGS = [
  { rank:1, conf:"SEC",      collabs:1842, impressions:"892.4M", avgEng:"7.8%", topSchool:"LSU",     topSport:"Gymnastics", change:"+14%", color:"#FF4D00" },
  { rank:2, conf:"Big Ten",  collabs:1204, impressions:"541.2M", avgEng:"6.9%", topSchool:"Oregon",  topSport:"Track",      change:"+8%",  color:"#00C2FF" },
  { rank:3, conf:"Big East", collabs:891,  impressions:"389.7M", avgEng:"8.2%", topSchool:"UConn",   topSport:"Basketball", change:"+11%", color:"#002868" },
  { rank:4, conf:"ACC",      collabs:744,  impressions:"312.1M", avgEng:"6.4%", topSchool:"Clemson", topSport:"Football",   change:"+5%",  color:"#7B2FFF", locked:true },
  { rank:5, conf:"Big 12",   collabs:698,  impressions:"287.3M", avgEng:"7.1%", topSchool:"Texas",   topSport:"Football",   change:"+9%",  color:"#FFB800", locked:true },
];


const TEAMS = [
  { id:"oregon",  name:"Oregon Softball",   school:"University of Oregon",  sport:"Softball",    conference:"Big Ten", color:"#007030",accent:"#FEE123",logo:"O",collabs:28,impressions:"34.2M",eng:"8.1%",active:12,total:24 },
  { id:"alabama", name:"Alabama Football",  school:"University of Alabama", sport:"Football",    conference:"SEC",     color:"#9E1B32",accent:"#FFFFFF",logo:"A",collabs:94,impressions:"412.8M",eng:"7.3%",active:31,total:85 },
  { id:"lsu",     name:"LSU Gymnastics",    school:"LSU",                   sport:"Gymnastics",  conference:"SEC",     color:"#461D7C",accent:"#FDD023",logo:"L",collabs:41,impressions:"198.4M",eng:"11.2%",active:9,total:16 },
  { id:"uconn",   name:"UConn Women's BBall",school:"UConn",                sport:"Basketball",  conference:"Big East",color:"#002868",accent:"#FFFFFF",logo:"UC",collabs:56,impressions:"156.1M",eng:"9.4%",active:14,total:17 },
];

const BRANDS_ALL = [
  { id:"monster",name:"Monster Energy",logo:"M",color:"#00D100",collabs:34,impressions:"142.8M",avgEng:"8.4%",sports:["Motorsports","MMA","Snow"],change:"+12%",platforms:{instagram:44,tiktok:28,youtube:18,twitter:10} },
  { id:"gatorade",name:"Gatorade",logo:"G",color:"#FF6600",collabs:28,impressions:"98.3M",avgEng:"6.9%",sports:["Football","Basketball"],change:"+5%",platforms:{instagram:52,tiktok:22,youtube:14,twitter:12} },
  { id:"nike",name:"Nike",logo:"N",color:"#111",colorAlt:"#FFF",collabs:22,impressions:"87.1M",avgEng:"7.2%",sports:["Football","Basketball","Track"],change:"+3%",platforms:{instagram:60,tiktok:18,youtube:12,twitter:10} },
  { id:"vuori",name:"Vuori",logo:"V",color:"#2D6A4F",collabs:19,impressions:"54.6M",avgEng:"11.8%",sports:["Gymnastics","Lifestyle"],change:"+41%",platforms:{instagram:48,tiktok:38,youtube:8,twitter:6} },
];

const MARKETS = [
  { id:"tuscaloosa", city:"Tuscaloosa", state:"AL", school:"University of Alabama", color:"#9E1B32", lat:33.21, lng:-87.57 },
  { id:"batonrouge",  city:"Baton Rouge",  state:"LA", school:"LSU",                   color:"#461D7C", lat:30.44, lng:-91.19 },
  { id:"eugene",      city:"Eugene",        state:"OR", school:"University of Oregon",  color:"#007030", lat:44.05, lng:-123.09 },
  { id:"storrs",      city:"Storrs",        state:"CT", school:"UConn",                 color:"#002868", lat:41.81, lng:-72.25 },
];

const LOCAL_BRANDS = [
  // Tuscaloosa / Alabama
  { id:"lb1",  market:"tuscaloosa", name:"Denny Chimes Auto Group",   logo:"DC", color:"#9E1B32", category:"Automotive",      budget:"$2,000-5,000",   sports:["Football","Basketball"],    athletes:2, status:"active",   verified:true,  contact:"partnerships@dennychimes.com",   desc:"Tuscaloosa's largest Ford & Toyota dealer, serving UA families since 1987." },
  { id:"lb2",  market:"tuscaloosa", name:"The Houndstooth Sports Bar", logo:"HT", color:"#FF6600", category:"Food & Bev",       budget:"$500-1,500",     sports:["Football","All Sports"],    athletes:4, status:"active",   verified:true,  contact:"marketing@houndstoothbar.com",   desc:"The most popular game-day sports bar in Tuscaloosa, steps from Bryant-Denny." },
  { id:"lb3",  market:"tuscaloosa", name:"Alabama Credit Union",       logo:"AC", color:"#002868", category:"Finance",          budget:"$5,000-15,000",  sports:["All Sports"],               athletes:0, status:"open",    verified:true,  contact:"nil@alabamacu.org",               desc:"Local credit union offering NIL education and financial literacy partnerships." },
  { id:"lb4",  market:"tuscaloosa", name:"Bama Fitness & Performance", logo:"BF", color:"#00D97E", category:"Health & Fitness",  budget:"$1,000-3,000",   sports:["Football","Track","Gym"],   athletes:3, status:"active",   verified:false, contact:"info@bamafitness.com",            desc:"Elite training facility partnering with UA athletes on recovery content." },
  { id:"lb5",  market:"tuscaloosa", name:"Crimson Tide Apparel Co.",   logo:"CT", color:"#9E1B32", category:"Apparel",          budget:"$1,000-2,500",   sports:["Football","Basketball"],    athletes:1, status:"open",    verified:true,  contact:"collabs@crimsontide.co",         desc:"Local custom apparel brand, specializing in limited-edition athlete collections." },
  { id:"lb6",  market:"tuscaloosa", name:"Druid City Brewing Co.",     logo:"DB", color:"#4A3728", category:"Food & Bev",       budget:"$1,500-4,000",   sports:["Football","All Sports"],    athletes:0, status:"open",    verified:false, contact:"events@druidcitybrewing.com",    desc:"Tuscaloosa craft brewery and events space looking for brand ambassadors 21+." },
  { id:"lb7",  market:"tuscaloosa", name:"Valor Real Estate Group",    logo:"VR", color:"#00C2FF", category:"Real Estate",      budget:"$2,000-6,000",   sports:["Football","Basketball"],    athletes:0, status:"open",    verified:true,  contact:"nil@valorrealestate.com",        desc:"UA-area property firm targeting student-athlete housing and alumni network." },
  { id:"lb8",  market:"tuscaloosa", name:"Mellow Mushroom Tuscaloosa", logo:"MM", color:"#7B2FFF", category:"Food & Bev",       budget:"$500-2,000",     sports:["All Sports"],               athletes:2, status:"active",  verified:true,  contact:"bama@mellowmushroom.com",        desc:"Fan-favorite pizza spot on the Strip, active NIL partner since 2022." },
  // Baton Rouge / LSU
  { id:"lb9",  market:"batonrouge", name:"Tiger Town Auto Mall",       logo:"TT", color:"#461D7C", category:"Automotive",       budget:"$3,000-8,000",   sports:["Football","Gymnastics"],    athletes:1, status:"active",  verified:true,  contact:"nil@tigertownauto.com",          desc:"BR's largest dealership group, official partner of LSU Athletics." },
  { id:"lb10", market:"batonrouge", name:"Walk-On's Sports Bistreaux", logo:"WO", color:"#FF6600", category:"Food & Bev",       budget:"$1,000-3,000",   sports:["Football","All Sports"],    athletes:5, status:"active",  verified:true,  contact:"partnerships@walk-ons.com",      desc:"Louisiana's most iconic sports restaurant, founded by LSU athletes." },
  { id:"lb11", market:"batonrouge", name:"BREC Aquatic Center",        logo:"BR", color:"#00C2FF", category:"Health & Fitness",  budget:"$500-2,000",     sports:["Swimming","Track"],         athletes:0, status:"open",   verified:false, contact:"events@brec.org",                desc:"Baton Rouge recreation looking for swimming and track athlete ambassadors." },
  // Eugene / Oregon
  { id:"lb12", market:"eugene",     name:"Track Town Pizza",            logo:"TP", color:"#007030", category:"Food & Bev",       budget:"$500-1,500",     sports:["Track","All Sports"],       athletes:3, status:"active",  verified:true,  contact:"nil@tracktownpizza.com",         desc:"Eugene's most beloved pizza spot, deep roots in track & field culture." },
  { id:"lb13", market:"eugene",     name:"Pacific Athletic Club",       logo:"PA", color:"#00D97E", category:"Health & Fitness",  budget:"$1,000-4,000",   sports:["Track","Softball","Swim"],  athletes:2, status:"active",  verified:true,  contact:"partners@pacificac.com",         desc:"Premium training and wellness club partnering with Oregon athletes." },
  // Storrs / UConn
  { id:"lb14", market:"storrs",     name:"UConn Co-op Bookstore",       logo:"UC", color:"#002868", category:"Retail",           budget:"$1,000-3,000",   sports:["Basketball","All Sports"],  athletes:2, status:"active",  verified:true,  contact:"nil@uconncoopbookstore.com",     desc:"Official campus store running athlete ambassador programs since 2021." },
  { id:"lb15", market:"storrs",     name:"Storrs Center Eats",          logo:"SC", color:"#E85D04", category:"Food & Bev",       budget:"$500-1,500",     sports:["Basketball","All Sports"],  athletes:1, status:"active",  verified:false, contact:"hello@storrscenter.com",         desc:"Restaurant row adjacent to campus, looking for basketball player partners." },
];

const CATEGORIES = ["All","Food & Bev","Automotive","Health & Fitness","Finance","Apparel","Retail","Real Estate"];
const BUDGET_RANGES = ["Any Budget","Under $1,000","$1,000–$5,000","$5,000+"];




// ─── COLLAB DETAIL & WATCHLIST DATA ──────────────────────────────────────────
// Extended collab history keyed by athlete handle
const ATHLETE_COLLAB_HISTORY = {
  "@travispastrana": {
    bio:"Professional motorsports athlete · 30+ year career · Monster Energy athlete since 2003",
    followers:"2.1M", following:"412", totalCollabs:28, totalImpressions:"342M",
    avgEng:"9.2%", avgImpr:"12.2M", sportBenchmarkEng:"8.9%",
    history:[
      { id:"tp1", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"youtube",   date:"May 2026",  impressions:"66.1M",engRate:"9.2%", likes:"1.85M",comments:"6.6K",  caption:"The RM Zilla on water. I don't even know how to explain what just happened. #ad #MonsterEnergy" },
      { id:"tp2", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"instagram", date:"Apr 2026",  impressions:"18.4M",engRate:"8.1%", likes:"614K", comments:"4.2K",  caption:"Back in the saddle. Nothing like the smell of race fuel in the morning. #MonsterEnergy #ad" },
      { id:"tp3", brand:"Nitro Circus",  brandLogo:"NC",brandColor:"#FF4D00",platform:"instagram",date:"Mar 2026",  impressions:"9.2M", engRate:"7.4%", likes:"289K", comments:"1.8K",  caption:"Season opener. Let's get it. @nitrocircus #ad" },
      { id:"tp4", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"youtube",   date:"Feb 2026",  impressions:"41.2M",engRate:"10.1%",likes:"1.2M", comments:"8.9K",  caption:"First look at the new build. This thing is WILD. #MonsterEnergy #ad" },
      { id:"tp5", brand:"Subaru",        brandLogo:"SU",brandColor:"#003399",platform:"instagram",date:"Jan 2026",  impressions:"7.8M", engRate:"6.8%", likes:"198K", comments:"2.1K",  caption:"The daily driver for someone who doesn't really do daily driving. @subaru_usa #ad" },
    ]
  },
  "@livvy": {
    bio:"LSU Gymnastics · All-American · One of college sports' most followed athletes",
    followers:"4.2M", following:"891", totalCollabs:24, totalImpressions:"188M",
    avgEng:"12.4%", avgImpr:"7.8M", sportBenchmarkEng:"9.8%",
    history:[
      { id:"ld1", brand:"Vuori",      brandLogo:"V", brandColor:"#2D6A4F",platform:"tiktok",    date:"May 2026", impressions:"11.2M",engRate:"12.4%",likes:"891K", comments:"14.2K", caption:"Morning routine just hits different when the fit is right. @vuoriclothing #ad" },
      { id:"ld2", brand:"Vuori",      brandLogo:"V", brandColor:"#2D6A4F",platform:"instagram", date:"Apr 2026", impressions:"8.4M", engRate:"11.8%",likes:"712K", comments:"9.8K",  caption:"Recovery day essentials. Cannot recommend this set enough. @vuoriclothing #ad" },
      { id:"ld3", brand:"Accelerator Active", brandLogo:"AA",brandColor:"#FF6600",platform:"instagram",date:"Mar 2026", impressions:"6.1M", engRate:"10.2%",likes:"498K", comments:"7.1K", caption:"Fueling every routine. @acceleratoractive #ad #sponsored" },
      { id:"ld4", brand:"American Eagle",brandLogo:"AE",brandColor:"#00C2FF",platform:"tiktok",  date:"Feb 2026", impressions:"14.8M",engRate:"14.1%",likes:"1.1M", comments:"18.4K", caption:"New AE collab just dropped and I am OBSESSED. @americaneagle #ad" },
      { id:"ld5", brand:"Vuori",      brandLogo:"V", brandColor:"#2D6A4F",platform:"youtube",   date:"Jan 2026", impressions:"3.2M", engRate:"8.9%", likes:"198K", comments:"4.4K",  caption:"Full morning routine with my @vuoriclothing haul — 20 min vlog" },
    ]
  },
  "@bryceyoung9": {
    bio:"Alabama Football QB · 2021 Heisman Trophy · First overall pick NFL Draft 2023",
    followers:"1.8M", following:"312", totalCollabs:12, totalImpressions:"74M",
    avgEng:"7.8%", avgImpr:"6.2M", sportBenchmarkEng:"5.3%",
    history:[
      { id:"by1", brand:"Gatorade",   brandLogo:"G", brandColor:"#FF6600",platform:"instagram", date:"May 2026", impressions:"6.1M", engRate:"7.8%", likes:"312K", comments:"4.1K",  caption:"Fueling every rep. Every play. Every moment. #ad #Gatorade" },
      { id:"by2", brand:"Nike",       brandLogo:"N", brandColor:"#111",   platform:"instagram", date:"Apr 2026", impressions:"9.8M", engRate:"8.9%", likes:"487K", comments:"6.2K",  caption:"New season. New cleats. Same mentality. @nike #ad" },
      { id:"by3", brand:"Gatorade",   brandLogo:"G", brandColor:"#FF6600",platform:"tiktok",    date:"Mar 2026", impressions:"4.2M", engRate:"7.1%", likes:"214K", comments:"3.8K",  caption:"Hydration check. Who else lives on this stuff? @gatorade #ad" },
      { id:"by4", brand:"Beats",      brandLogo:"B", brandColor:"#FF0000",platform:"instagram", date:"Jan 2026", impressions:"5.4M", engRate:"6.8%", likes:"278K", comments:"3.2K",  caption:"Pre-game locked in. @beatsbydre #ad" },
    ]
  },
  "@oliversolberg01": {
    bio:"Professional Rally driver · Hyundai WRC Team · Monster Energy athlete",
    followers:"890K", following:"412", totalCollabs:18, totalImpressions:"112M",
    avgEng:"7.1%", avgImpr:"6.2M", sportBenchmarkEng:"8.9%",
    history:[
      { id:"os1", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"instagram",date:"Mar 2026", impressions:"20.0M",engRate:"7.1%", likes:"799K", comments:"13.4K", caption:"Mega day in Sweden with the Solbergs and the @monsterenergy crew #ad" },
      { id:"os2", brand:"Monster Energy",brandLogo:"M",brandColor:"#00D100",platform:"tiktok",   date:"Feb 2026", impressions:"14.2M",engRate:"8.4%", likes:"611K", comments:"9.8K",  caption:"POV: Your dad is Petter Solberg and this is a Tuesday. @monsterenergy #ad" },
      { id:"os3", brand:"Hyundai",     brandLogo:"HY",brandColor:"#003D9D",platform:"instagram", date:"Jan 2026", impressions:"8.8M", engRate:"6.2%", likes:"312K", comments:"4.1K",  caption:"New car. New chapter. Let's go @hyundai_motorsport #ad" },
    ]
  },
  "@paigebueckers": {
    bio:"UConn Women's Basketball · 2x Big East Player of Year · Nike athlete",
    followers:"1.4M", following:"289", totalCollabs:19, totalImpressions:"86M",
    avgEng:"6.1%", avgImpr:"4.5M", sportBenchmarkEng:"6.8%",
    history:[
      { id:"pb1", brand:"Gatorade",   brandLogo:"G", brandColor:"#FF6600",platform:"instagram", date:"May 2026", impressions:"3.8M", engRate:"6.1%", likes:"198K", comments:"2.8K",  caption:"Season isn't over until it's over. Locked in. #ad #Gatorade" },
      { id:"pb2", brand:"StockX",     brandLogo:"SX",brandColor:"#00D97E",platform:"instagram", date:"Apr 2026", impressions:"5.2M", engRate:"7.4%", likes:"271K", comments:"4.1K",  caption:"Dropped my first @stockx collab and it sold out in 4 minutes. #ad" },
      { id:"pb3", brand:"Nike",       brandLogo:"N", brandColor:"#111",   platform:"tiktok",    date:"Mar 2026", impressions:"6.8M", engRate:"8.2%", likes:"398K", comments:"6.1K",  caption:"The new PB1s are finally here. Worth the wait. @nike #ad" },
    ]
  },
};

// Watchlist module ref — athletes followed by current user
let _watchlist = new Set();
let _setWatchlistVersion = ()=>{};

const PLC = {instagram:"#E1306C",tiktok:"#FFF",youtube:"#FF0000",twitter:"#1DA1F2"};
const PLI = {
  instagram:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>,
  tiktok:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/></svg>,
  youtube:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="3"/><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"/></svg>,
  twitter:<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>,
};

// ─── SHARED PRIMITIVES ────────────────────────────────────────────────────────
const ProBlur = () => (
  <div style={{position:"absolute",inset:0,borderRadius:"inherit",backdropFilter:"blur(5px)",background:"rgba(7,9,15,0.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2}}>
    <span style={{display:"flex",alignItems:"center",gap:5,background:"rgba(123,47,255,0.2)",border:"1px solid rgba(123,47,255,0.3)",borderRadius:6,padding:"4px 12px"}}>
      <Ic n="lock" size={11} color="#A78BFF" sw={2}/>
      <span style={{fontSize:10,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>PRO</span>
    </span>
  </div>
);

const StatBox = ({label,value,color}) => (
  <div style={{background:"rgba(0,0,0,0.3)",borderRadius:8,padding:"9px 8px",textAlign:"center"}}>
    <div style={{fontSize:15,fontWeight:900,color:color||"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{value}</div>
    <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6,marginTop:2}}>{label}</div>
  </div>
);

const DemoHeader = ({nav,setNav}) => (
  <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"rgba(7,9,15,0.98)",borderTop:"1px solid rgba(255,255,255,0.07)",padding:"10px 0 18px",display:"flex",justifyContent:"space-around",backdropFilter:"blur(20px)",zIndex:100}}>
    {[{n:"feed",icon:"feed",label:"Feed"},{n:"highlights",icon:"chart",label:"Highlights"},{n:"search",icon:"search",label:"Search"},{n:"brands",icon:"tag",label:"Brands"},{n:"local",icon:"pin",label:"Local"}].map(i=>(
      <button key={i.n} onClick={()=>setNav(i.n)} style={{background:"none",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:4,cursor:"pointer",padding:"0 14px"}}>
        <Ic n={i.icon} size={20} color={nav===i.n?"#A78BFF":C.sub} sw={nav===i.n?2:1.5}/>
        <span style={{fontSize:9,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase",color:nav===i.n?"#A78BFF":C.sub}}>{i.label}</span>
      </button>
    ))}
  </div>
);


// ─── PROFILE AVATAR — top-right avatar that opens the profile sheet ───────────
const ProfileAvatar = () => {
  const ROLE_COLORS = {fan:"#7B2FFF",brand:"#FF4D00",agent:"#00D97E",school:"#00C2FF"};
  const rc = ROLE_COLORS[_role]||"#7B2FFF";
  return (
    <button onClick={()=>_setProfileOpen(true)} style={{background:"none",border:"none",cursor:"pointer",padding:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${rc}88,${rc}44)`,border:`2px solid ${rc}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Ic n="user" size={14} color="white" sw={1.8}/>
      </div>
    </button>
  );
};

// ─── PROFILE SHEET — slides up from bottom as an overlay ──────────────────────
const ProfileSheet = ({ onClose }) => {
  const ROLE_COLORS = {fan:"#7B2FFF",brand:"#FF4D00",agent:"#00D97E",school:"#00C2FF"};
  const rc = ROLE_COLORS[_role]||"#7B2FFF";
  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:200,backdropFilter:"blur(4px)"}}/>
      {/* Sheet */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"#0D0F18",borderTop:`2px solid ${rc}44`,borderRadius:"20px 20px 0 0",zIndex:201,maxHeight:"88vh",overflowY:"auto",animation:"slideUp .28s cubic-bezier(0.34,1.1,0.64,1)"}}>
        <style>{`@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}`}</style>
        {/* Handle */}
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 4px"}}>
          <div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)"}}/>
        </div>
        <ProfilePage role={_role} onClose={onClose}/>
      </div>
    </>
  );
};

const DemoBanner = () => (
  <div style={{background:"linear-gradient(90deg,rgba(123,47,255,0.15),rgba(255,77,0,0.1))",borderBottom:"1px solid rgba(123,47,255,0.2)",padding:"7px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
    <div style={{display:"flex",alignItems:"center",gap:7}}>
      <Ic n="zap" size={11} color="#A78BFF" sw={2}/>
      <span style={{fontSize:10,fontWeight:700,color:"#A78BFF",fontFamily:"'Barlow',sans-serif"}}>Demo Mode — Sample data for illustration</span>
    </div>
    <span style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",flexShrink:0}}>Sync v0.1</span>
  </div>
);

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
const Landing = ({ onEnter }) => {
  const roles=[
    {id:"fan",    icon:"feed",  label:"Browse the Feed",       sub:"See every brand collab happening now",color:"#7B2FFF"},
    {id:"brand",  icon:"tag",   label:"Explore as a Brand",    sub:"Campaign analytics & athlete discovery",color:"#FF4D00"},
    {id:"agent",  icon:"shield",label:"Explore as an Agent",   sub:"Client portfolio & performance data",  color:"#00D97E"},
    {id:"school", icon:"search",label:"Explore as a School",   sub:"Full roster NIL visibility",           color:"#00C2FF"},
  ];
  return (
    <div style={{minHeight:"100vh",background:C.bg,backgroundImage:"radial-gradient(ellipse at 30% 0%,rgba(123,47,255,0.18) 0%,transparent 55%),radial-gradient(ellipse at 80% 20%,rgba(255,77,0,0.1) 0%,transparent 50%)"}}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>

      {/* Nav */}
      <div style={{padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <Bolt size={30}/>
          <Wordmark h={18}/>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <div style={{width:7,height:7,borderRadius:"50%",background:"#00D97E",boxShadow:"0 0 8px #00D97E",animation:"pulse 2s infinite"}}/>
          <span style={{fontSize:10,color:"#00D97E",fontWeight:700,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>LIVE DEMO</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{padding:"32px 24px 28px",animation:"fadeUp .6s ease both"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:7,background:"rgba(123,47,255,0.12)",border:"1px solid rgba(123,47,255,0.25)",borderRadius:20,padding:"5px 13px",marginBottom:20}}>
          <Ic n="zap" size={11} color="#A78BFF" sw={2}/>
          <span style={{fontSize:10,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>ATHLETE BRAND PARTNERSHIPS</span>
        </div>
        <h1 style={{fontSize:34,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,lineHeight:1.1,marginBottom:14}}>
          Every collab.<br/>Every platform.<br/><span style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>One place.</span>
        </h1>
        <p style={{fontSize:13,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.7,marginBottom:0,maxWidth:340}}>
          Sync centralizes every athlete brand collaboration across YouTube, Instagram, TikTok, and Twitter — with live performance data, roster analytics, and brand campaign intelligence.
        </p>
      </div>

      {/* Live stats strip */}
      <div style={{margin:"0 20px 28px",background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:14,padding:"14px 0",display:"grid",gridTemplateColumns:"1fr 1fr 1fr",position:"relative",overflow:"hidden",animation:"fadeUp .6s .1s ease both"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,#7B2FFF,#FF4D00)"}}/>
        {[{v:"1,468",l:"Collabs Tracked"},{v:"1.2B",l:"Total Impressions"},{v:"7.9%",l:"Avg Eng Rate"}].map((s,i)=>(
          <div key={s.l} style={{textAlign:"center",padding:"0 8px",borderRight:i<2?"1px solid rgba(255,255,255,0.07)":"none"}}>
            <div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
            <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.7,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* What Sync does */}
      <div style={{padding:"0 20px 28px",animation:"fadeUp .6s .15s ease both"}}>
        <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.5,textTransform:"uppercase",marginBottom:14}}>Built for everyone in the ecosystem</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[
            {icon:"zap",   color:"#7B2FFF",title:"Athletes",       body:"See your full collab history, impression data, and how you compare to peers."},
            {icon:"tag",   color:"#FF4D00",title:"Brands",         body:"Verified performance data before, during, and after every partnership."},
            {icon:"shield",color:"#00D97E",title:"Agencies",       body:"Client portfolio dashboards. Claim athletes without social logins."},
            {icon:"search",color:"#00C2FF",title:"Athletic Depts.",body:"Real-time NIL activity across your entire roster in one place."},
          ].map(item=>(
            <div key={item.title} style={{display:"flex",gap:12,padding:"12px 14px",background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,alignItems:"flex-start"}}>
              <div style={{width:34,height:34,borderRadius:9,background:`${item.color}18`,border:`1px solid ${item.color}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Ic n={item.icon} size={16} color={item.color} sw={1.5}/>
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{item.title}</div>
                <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",marginTop:2,lineHeight:1.5}}>{item.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enter CTA */}
      <div style={{padding:"0 20px 48px",animation:"fadeUp .6s .2s ease both"}}>
        <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.5,textTransform:"uppercase",marginBottom:14}}>Explore the platform</div>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {roles.map(role=>(
            <button key={role.id} onClick={()=>onEnter(role.id)}
              style={{background:`linear-gradient(135deg,${role.color}14,${role.color}07)`,border:`1px solid ${role.color}35`,borderRadius:14,padding:"14px 18px",cursor:"pointer",display:"flex",alignItems:"center",gap:12,textAlign:"left",transition:"all .15s"}}>
              <div style={{width:40,height:40,borderRadius:10,background:`${role.color}22`,border:`1px solid ${role.color}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Ic n={role.icon} size={18} color={role.color} sw={1.5}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.3}}>{role.label}</div>
                <div style={{fontSize:11,color:role.color,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{role.sub}</div>
              </div>
              <Ic n="arrow" size={16} color={role.color} sw={1.5}/>
            </button>
          ))}
        </div>
        <p style={{fontSize:11,color:"#2A3050",textAlign:"center",fontFamily:"'Barlow',sans-serif",marginTop:20}}>
          Powered by SocialPruf data infrastructure
        </p>
      </div>
    </div>
  );
};


// ─── COLLAB DETAIL SHEET ─────────────────────────────────────────────────────
const CollabDetailSheet = ({ post, onClose }) => {
  const data = ATHLETE_COLLAB_HISTORY[post.handle];
  const [tab, setTab] = useState("detail");
  const aboveAvg = data ? (parseFloat(post.engRate) - parseFloat(data.sportBenchmarkEng)).toFixed(1) : null;

  return (
    <>
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",zIndex:200,backdropFilter:"blur(4px)"}}/>
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"#0D0F18",borderTop:`2px solid ${post.brandColor}55`,borderRadius:"20px 20px 0 0",zIndex:201,maxHeight:"90vh",overflowY:"auto",animation:"slideUp .28s cubic-bezier(0.34,1.1,0.64,1)"}}>
        {/* Handle */}
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 0"}}>
          <div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)"}}/>
        </div>
        {/* Post header */}
        <div style={{padding:"14px 20px 0"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:`linear-gradient(135deg,${post.avatarColor}88,${post.avatarColor}44)`,border:`2px solid ${post.avatarColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{post.avatar}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.athlete}</div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{post.sport}</div>
            </div>
            <div style={{width:40,height:40,borderRadius:10,background:post.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{post.brandLogo}</div>
          </div>
          {/* Tabs */}
          <div style={{display:"flex",gap:0,borderBottom:"1px solid rgba(255,255,255,0.07)",marginBottom:16}}>
            {["detail","history","compare"].map(t=>(
              <button key={t} onClick={()=>setTab(t)} style={{background:"none",border:"none",padding:"8px 16px 11px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"capitalize",color:tab===t?"#FFF":C.sub,borderBottom:tab===t?`2px solid ${post.brandColor}`:"2px solid transparent",cursor:"pointer",marginBottom:"-1px"}}>{t}</button>
            ))}
          </div>
        </div>

        <div style={{padding:"0 20px 40px"}}>
          {/* DETAIL TAB */}
          {tab==="detail" && (
            <div>
              {/* Media — real thumbnail if available */}
              <div style={{width:"100%",aspectRatio:"4/5",background:`linear-gradient(160deg,${post.grad[0]},${post.grad[1]})`,borderRadius:14,marginBottom:16,position:"relative",overflow:"hidden"}}>
                {post.img && (
                  <img src={post.img} alt={post.athlete}
                    style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
                )}
                {/* Gradient overlay for caption legibility */}
                <div style={{position:"absolute",inset:0,background:"linear-gradient(0deg,rgba(0,0,0,0.75) 0%,rgba(0,0,0,0.1) 50%,transparent 100%)"}}/>
                {/* Caption */}
                <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"14px 16px"}}>
                  <div style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.9)",fontFamily:"'Barlow',sans-serif",lineHeight:1.4}}>{post.caption}</div>
                </div>
                {/* Platform badge */}
                <div style={{position:"absolute",top:10,right:10,background:"rgba(0,0,0,0.55)",backdropFilter:"blur(6px)",borderRadius:6,padding:"3px 8px",display:"flex",alignItems:"center",gap:4}}>
                  <div style={{color:PLC[post.platform],width:11,height:11}}>{PLI[post.platform]}</div>
                  <span style={{fontSize:9,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700,textTransform:"capitalize"}}>{post.platform}</span>
                </div>
              </div>

              {/* Brand + date */}
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:32,height:32,borderRadius:8,background:post.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.brandLogo}</div>
                  <div>
                    <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.brand}</div>
                    <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>Brand Partnership · #ad</div>
                  </div>
                </div>
                <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{post.timeAgo} ago</div>
              </div>

              {/* Performance metrics — Pro gated */}
              <div style={{marginBottom:16}}>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Post Performance</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {[
                    {l:"Impressions",v:post.impressions,c:C.cyan,    locked:false},
                    {l:"Eng Rate",   v:post.engRate,    c:C.green,   locked:false},
                    {l:"Likes",      v:post.likes,      c:"#FF4D6A", locked:false},
                    {l:"vs Sport Avg",v:aboveAvg?`${aboveAvg>0?"+":""}${aboveAvg}pts`:"+2.5pts",c:aboveAvg>=0?C.green:"#FF4D6A",locked:false},
                  ].map(s=>(
                    <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:10,padding:"11px 12px",position:"relative",overflow:"hidden"}}>
                      <div style={{fontSize:18,fontWeight:900,color:s.c,fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6,marginTop:3}}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Athlete quick stats */}
              {data && (
                <div style={{background:`linear-gradient(135deg,${post.avatarColor}12,rgba(255,255,255,0.02))`,border:`1px solid ${post.avatarColor}25`,borderRadius:12,padding:"14px 16px"}}>
                  <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>{post.athlete} · Overview</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:10}}>
                    {[{l:"Followers",v:data.followers},{l:"Collabs",v:data.totalCollabs},{l:"Avg Eng",v:data.avgEng}].map(s=>(
                      <div key={s.l} style={{textAlign:"center"}}>
                        <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                        <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2}}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>{data.bio}</div>
                </div>
              )}

              {/* Open on platform CTA */}
              <a href={post.postUrl||"#"} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none",display:"block",marginTop:16}}>
                <button style={{width:"100%",background:`linear-gradient(135deg,${post.brandColor},${post.brandColor}88)`,border:"none",borderRadius:12,padding:"13px 0",fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                  <div style={{color:"white",width:15,height:15}}>{PLI[post.platform]}</div>
                  View on {post.platform.charAt(0).toUpperCase()+post.platform.slice(1)}
                </button>
              </a>
            </div>
          )}

          {/* HISTORY TAB */}
          {tab==="history" && data && (
            <div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:14}}>All brand collabs by {post.athlete} — most recent first</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {data.history.map((h,i)=>(
                  <div key={h.id} style={{background:i===0?`${post.avatarColor}12`:C.surface,border:`1px solid ${i===0?post.avatarColor+"30":C.border}`,borderRadius:12,padding:"13px 14px"}}>
                    {i===0&&<div style={{fontSize:9,fontWeight:800,color:post.avatarColor,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,marginBottom:8}}>THIS POST</div>}
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{width:30,height:30,borderRadius:7,background:h.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{h.brandLogo}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{h.brand}</div>
                        <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{h.date} · {h.platform}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{h.impressions}</div>
                        <div style={{fontSize:10,fontWeight:700,color:C.green,fontFamily:"'Barlow',sans-serif"}}>{h.engRate}</div>
                      </div>
                    </div>
                    <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.4,fontStyle:"italic"}}>"{h.caption}"</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMPARE TAB */}
          {tab==="compare" && data && (
            <div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:14}}>How {post.athlete}'s engagement stacks up against sport average</div>
              {/* Engagement bar comparison */}
              {[
                {label:"This post",    val:parseFloat(post.engRate),   color:post.avatarColor,   max:16},
                {label:"Athlete avg",  val:parseFloat(data.avgEng),    color:C.cyan,             max:16},
                {label:`${post.sport.split("·")[0].trim()} avg`, val:parseFloat(data.sportBenchmarkEng), color:C.sub, max:16},
              ].map((row,i)=>(
                <div key={row.label} style={{marginBottom:14}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                    <span style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif"}}>{row.label}</span>
                    <span style={{fontSize:13,fontWeight:900,color:row.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{row.val}%</span>
                  </div>
                  <div style={{height:8,borderRadius:4,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${(row.val/row.max)*100}%`,background:row.color,borderRadius:4,transition:"width .6s ease"}}/>
                  </div>
                </div>
              ))}
              {/* Collab frequency chart */}
              <div style={{marginTop:20,background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:12}}>Collab Frequency — Last 6 Months</div>
                <div style={{display:"flex",alignItems:"flex-end",gap:6,height:60}}>
                  {[2,3,4,3,5,data.history.length>0?data.history.length:4].map((v,i)=>(
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                      <div style={{width:"100%",background:i===5?post.avatarColor:`${post.avatarColor}44`,borderRadius:"3px 3px 0 0",height:`${(v/6)*52}px`,transition:"height .4s ease"}}/>
                      <span style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>
                        {["Dec","Jan","Feb","Mar","Apr","May"][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{marginTop:14,background:`linear-gradient(135deg,rgba(0,217,126,0.08),rgba(0,194,255,0.06))`,border:"1px solid rgba(0,217,126,0.2)",borderRadius:12,padding:"12px 16px"}}>
                <div style={{fontSize:11,fontWeight:700,color:C.green,fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>
                  {parseFloat(post.engRate) > parseFloat(data.sportBenchmarkEng) ? "Above Sport Average" : "Below Sport Average"}
                </div>
                <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>
                  {post.athlete}'s engagement rate of {post.engRate} is {Math.abs(parseFloat(post.engRate)-parseFloat(data.sportBenchmarkEng)).toFixed(1)} points {parseFloat(post.engRate)>parseFloat(data.sportBenchmarkEng)?"above":"below"} the {post.sport.split("·")[0].trim()} benchmark of {data.sportBenchmarkEng}.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// ─── WATCHLIST SHEET ─────────────────────────────────────────────────────────
const WatchlistSheet = ({ onClose }) => {
  const [,forceUpdate] = useState(0);
  _setWatchlistVersion = ()=>forceUpdate(v=>v+1);
  const watched = POSTS.filter(p=>_watchlist.has(p.handle));

  return (
    <>
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",zIndex:200,backdropFilter:"blur(4px)"}}/>
      <div style={{position:"fixed",bottom:0,left:0,right:0,maxWidth:480,margin:"0 auto",background:"#0D0F18",borderTop:"2px solid rgba(123,47,255,0.4)",borderRadius:"20px 20px 0 0",zIndex:201,maxHeight:"80vh",overflowY:"auto",animation:"slideUp .28s cubic-bezier(0.34,1.1,0.64,1)"}}>
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 4px"}}><div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)"}}/></div>
        <div style={{padding:"0 20px 40px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <div>
              <div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Watchlist</div>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{_watchlist.size} athlete{_watchlist.size!==1?"s":""} followed</div>
            </div>
            <button onClick={onClose} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"6px 12px",fontSize:11,fontWeight:700,color:C.mid,fontFamily:"'Barlow Condensed',sans-serif",cursor:"pointer"}}>Done</button>
          </div>

          {_watchlist.size===0 ? (
            <div style={{textAlign:"center",padding:"40px 20px"}}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:14}}><Ic n="bookmark" size={40} color="#2A3050" sw={1}/></div>
              <div style={{fontSize:15,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:6}}>No athletes followed yet</div>
              <div style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>Tap the bookmark icon on any post to follow that athlete and get updates when they post new collabs.</div>
            </div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {watched.map(post=>{
                const data = ATHLETE_COLLAB_HISTORY[post.handle];
                return (
                  <div key={post.handle} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                      <div style={{width:42,height:42,borderRadius:"50%",background:`linear-gradient(135deg,${post.avatarColor}88,${post.avatarColor}44)`,border:`2px solid ${post.avatarColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{post.avatar}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:15,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.athlete}</div>
                        <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{post.sport}</div>
                      </div>
                      <button onClick={()=>{_watchlist.delete(post.handle);_setWatchlistVersion();}} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
                        <Ic n="x" size={14} color="#3A4060" sw={2}/>
                      </button>
                    </div>
                    {data && (
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                        {[{l:"Collabs",v:data.totalCollabs},{l:"Total Impr",v:data.totalImpressions},{l:"Avg Eng",v:data.avgEng}].map(s=>(
                          <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:7,padding:"7px 6px",textAlign:"center"}}>
                            <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                            <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:1}}>{s.l}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div style={{marginTop:10,display:"flex",alignItems:"center",gap:6}}>
                      <div style={{width:6,height:6,borderRadius:"50%",background:"#00D97E",boxShadow:"0 0 6px #00D97E"}}/>
                      <span style={{fontSize:10,color:"#00D97E",fontFamily:"'Barlow',sans-serif"}}>Latest: {post.brand} collab · {post.timeAgo}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// ─── FEED PAGE ────────────────────────────────────────────────────────────────
const FeedPage = () => {
  const [filter,setFilter]=useState("All");
  const [detail,setDetail]=useState(null);
  const [watchlistOpen,setWatchlistOpen]=useState(false);
  const [,forceWL]=useState(0);
  _setWatchlistVersion = ()=>forceWL(v=>v+1);
  const filters=["All","Motorsports","Gymnastics","Rally","Basketball","Basketball · NIL"];
  const [liked,setLiked]=useState({});
  const filtered=filter==="All"?POSTS:POSTS.filter(p=>p.sport.includes(filter));
  return (
    <div>
      <div style={{padding:"14px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:"#00D97E",boxShadow:"0 0 6px #00D97E",animation:"pulse 2s infinite"}}/>
              <span style={{fontSize:9,color:"#00D97E",fontWeight:700,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>LIVE</span>
            </div>
            <button onClick={()=>setWatchlistOpen(true)} style={{background:"none",border:"none",cursor:"pointer",padding:0,position:"relative"}}>
              <Ic n="bookmark" size={18} color={_watchlist.size>0?"#A78BFF":C.sub} sw={1.5}/>
              {_watchlist.size>0&&<div style={{position:"absolute",top:-3,right:-3,width:12,height:12,borderRadius:"50%",background:"#7B2FFF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:7,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{_watchlist.size}</div>}
            </button>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{display:"flex",gap:8,paddingBottom:12,overflowX:"auto",scrollbarWidth:"none"}}>
          {filters.map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{background:filter===f?"linear-gradient(135deg,rgba(123,47,255,0.25),rgba(255,77,0,0.15))":"rgba(255,255,255,0.05)",border:`1px solid ${filter===f?"rgba(123,47,255,0.5)":"rgba(255,255,255,0.07)"}`,borderRadius:20,padding:"5px 14px",fontSize:10,fontWeight:700,color:filter===f?"#A78BFF":C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,cursor:"pointer",whiteSpace:"nowrap",textTransform:"uppercase"}}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div style={{paddingBottom:90}}>
        {filtered.map(post=>(
          <div key={post.id} style={{background:"#111318",marginBottom:2,overflow:"hidden"}}>
            {/* Athlete header */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 14px 10px"}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{position:"relative"}}>
                  <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${post.avatarColor}88,${post.avatarColor}44)`,border:`2px solid ${post.avatarColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.avatar}</div>
                  <div style={{position:"absolute",bottom:-1,right:-1,width:16,height:16,borderRadius:"50%",background:post.platform==="tiktok"?"#111":PLC[post.platform],border:"1.5px solid #111318",display:"flex",alignItems:"center",justifyContent:"center",color:PLC[post.platform]}}>
                    {PLI[post.platform]}
                  </div>
                </div>
                <div>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{post.athlete}</div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{post.sport}</div>
                </div>
              </div>
              <Ic n="more" size={18} color="#3A4060" sw={1.5}/>
            </div>
            {/* Media — tap to open detail */}
            <div onClick={()=>setDetail(post)} style={{width:"100%",aspectRatio:"1/1",background:`linear-gradient(160deg,${post.grad[0]} 0%,${post.grad[1]} 100%)`,position:"relative",display:"flex",flexDirection:"column",justifyContent:"space-between",cursor:"pointer",overflow:"hidden"}}>
              {/* Real image — loads over gradient fallback */}
              {post.img && <img src={post.img} alt={post.athlete} onError={e=>e.target.style.display="none"} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"top",opacity:.75,zIndex:0}}/>}
              {post.tag&&(
                <div style={{padding:"12px 14px",position:"relative",zIndex:2}}>
                  <div style={{display:"inline-flex",alignItems:"center",gap:5,background:`${post.tagColor}22`,border:`1px solid ${post.tagColor}44`,backdropFilter:"blur(8px)",borderRadius:6,padding:"3px 10px",fontSize:9,fontWeight:800,color:post.tagColor,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>
                    <Ic n="zap" size={9} color={post.tagColor} sw={2}/>{post.tag}
                  </div>
                </div>
              )}
              <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",opacity:.15}}>
                <Ic n="link" size={90} color="white" sw={.6}/>
              </div>
              {/* Brand hero */}
              <div style={{padding:"14px 14px 16px",background:"linear-gradient(0deg,rgba(0,0,0,0.92) 0%,transparent 100%)",position:"relative",zIndex:2}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:40,height:40,borderRadius:10,background:post.brandColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",boxShadow:`0 4px 16px ${post.brandColor}55`,flexShrink:0}}>{post.brandLogo}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5}}>{post.brand}</div>
                    <div style={{fontSize:10,color:"rgba(255,255,255,0.5)",fontFamily:"'Barlow',sans-serif"}}>Brand Partnership · #ad</div>
                  </div>
                  <div style={{background:`${post.brandColor}22`,border:`1px solid ${post.brandColor}44`,borderRadius:6,padding:"4px 10px",fontSize:10,fontWeight:700,color:post.brandColor,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,flexShrink:0}}>VIEW →</div>
                </div>
              </div>
            </div>
            {/* Actions */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px 6px"}}>
              <div style={{display:"flex",gap:16,alignItems:"center"}}>
                <button onClick={()=>setLiked(l=>({...l,[post.id]:!l[post.id]}))} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
                  <Ic n="heart" size={21} color={liked[post.id]?"#FF4D6A":C.mid} sw={liked[post.id]?2:1.5}/>
                </button>
                <Ic n="chat" size={20} color={C.mid} sw={1.5}/>
                <Ic n="share" size={20} color={C.mid} sw={1.5}/>
              </div>
              <Ic n="bookmark" size={20} color={C.mid} sw={1.5}/>
            </div>
            <div style={{padding:"0 14px 5px"}}><span style={{fontSize:12,fontWeight:700,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>{post.likes} likes</span></div>
            <div style={{padding:"0 14px 8px"}}>
              <span style={{fontSize:12,fontWeight:700,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>{post.handle} </span>
              <span style={{fontSize:12,color:C.mid,fontFamily:"'Barlow',sans-serif"}}>{post.caption}</span>
            </div>
            {/* Metrics strip */}
            <div style={{display:"flex",margin:"2px 14px 10px",background:"rgba(255,255,255,0.03)",borderRadius:8,overflow:"hidden",border:"1px solid rgba(255,255,255,0.05)"}}>
              {[{l:"IMPRESSIONS",v:post.impressions,locked:true},{l:"ENG RATE",v:post.engRate,locked:true},{l:"PLATFORM",v:post.platform.charAt(0).toUpperCase()+post.platform.slice(1),locked:false}].map((s,i)=>(
                <div key={s.l} style={{flex:1,padding:"8px 8px",textAlign:"center",borderRight:i<2?"1px solid rgba(255,255,255,0.05)":"none",position:"relative"}}>
                  {s.locked?(
                    <>
                      <div style={{fontSize:12,fontWeight:800,color:"rgba(255,255,255,0.12)",fontFamily:"'Barlow Condensed',sans-serif",filter:"blur(4px)",userSelect:"none"}}>{s.v}</div>
                      <div style={{fontSize:8,color:"#2A3050",fontFamily:"'Barlow',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:.7,marginTop:1}}>{s.l}</div>
                      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}><Ic n="lock" size={11} color="#3A4060" sw={1.8}/></div>
                    </>
                  ):(
                    <>
                      <div style={{fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                      <div style={{fontSize:8,color:"#3A4060",fontFamily:"'Barlow',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:.7,marginTop:1}}>{s.l}</div>
                    </>
                  )}
                </div>
              ))}
            </div>
            <div style={{padding:"0 14px 12px"}}><span style={{fontSize:10,color:"#3A4060",fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.8}}>{post.timeAgo} ago</span></div>
          </div>
        ))}
        {/* Upgrade prompt */}
        <div style={{margin:"10px 16px 16px",background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:3}}>Unlock Performance Data</div>
            <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.4}}>See impressions, engagement rates, and full analytics on every collab.</div>
          </div>
          <div style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:9,padding:"9px 14px",fontSize:11,fontWeight:800,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",cursor:"pointer",flexShrink:0,whiteSpace:"nowrap"}}>Go Pro</div>
        </div>
      </div>
      {detail && <CollabDetailSheet post={detail} onClose={()=>setDetail(null)}/>}
      {watchlistOpen && <WatchlistSheet onClose={()=>setWatchlistOpen(false)}/>}
    </div>
  );
};

// ─── HIGHLIGHTS PAGE ──────────────────────────────────────────────────────────
const HighlightsPage = () => {
  const [tab,setTab]=useState("This Month");
  return (
    <div>
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.2),rgba(255,77,0,0.12))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:8,padding:"5px 13px",fontSize:11,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,cursor:"pointer"}}>UPGRADE →</div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,marginBottom:4}}>HIGHLIGHTS</div>
        <div style={{display:"flex",gap:0,marginBottom:0}}>
          {["This Month","Last 90 Days","All Time"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{background:"none",border:"none",padding:"8px 14px 12px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase",color:tab===t?"#FFF":C.sub,borderBottom:tab===t?"2px solid #FFB800":"2px solid transparent",cursor:"pointer"}}>{t}</button>
          ))}
        </div>
      </div>
      <div style={{padding:"16px 14px 100px"}}>
        {/* Stat cards */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:22}}>
          {[{l:"Collabs",v:"1,468",i:"link"},{l:"Impressions",v:"1.2B",i:"eye"},{l:"Avg Eng",v:"7.9%",i:"zap"}].map(s=>(
            <div key={s.l} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 8px",textAlign:"center"}}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:5}}><Ic n={s.i} size={14} color={C.mid} sw={1.5}/></div>
              <div style={{fontSize:17,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
              <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6,marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>
        {/* Platform breakdown */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <div style={{width:3,height:18,background:C.cyan,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Platform Breakdown</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {[{p:"YouTube",c:"#FF0000",pct:"45.9%",collabs:312},{p:"Instagram",c:"#E1306C",pct:"31.1%",collabs:541},{p:"TikTok",c:"#FFF",pct:"23.0%",collabs:428},{p:"Twitter/X",c:"#1DA1F2",pct:"—",collabs:187}].map(p=>(
              <div key={p.p} style={{background:C.surface,border:`1px solid ${p.c}22`,borderRadius:12,padding:13,position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${p.c}88,transparent)`}}/>
                <div style={{fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:6}}>{p.p}</div>
                <div style={{fontSize:19,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{p.pct}</div>
                <div style={{fontSize:9,color:p.c,fontFamily:"'Barlow',sans-serif",marginTop:4}}>{p.collabs} collabs</div>
              </div>
            ))}
          </div>
        </div>
        {/* Athlete leaderboard */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <div style={{width:3,height:18,background:C.orange,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Top Athletes</span>
          </div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {ATHLETES_LB.map((a,i)=>(
              <div key={a.rank} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 12px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {a.locked&&<ProBlur/>}
                <div style={{width:24,height:24,borderRadius:5,background:{1:"#FFB80020",2:"#C0C0C020",3:"#CD7F3220"}[a.rank]||"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:{1:"#FFB800",2:"#C0C0C0",3:"#CD7F32"}[a.rank]||C.sub,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.rank}</div>
                <div style={{width:34,height:34,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}44,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.avatar}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.name}</span>
                    {a.trending&&<Ic n="fire" size={11} color="#FF4D00" sw={1.5}/>}
                  </div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{a.sport} · {a.collabs} collabs</div>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.impressions}</div>
                  <div style={{fontSize:10,fontWeight:700,color:a.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{a.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Brand leaderboard */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <div style={{width:3,height:18,background:C.purple,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Top Brands</span>
          </div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {BRANDS_LB.map((b,i)=>(
              <div key={b.rank} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 12px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {b.locked&&<ProBlur/>}
                <div style={{width:24,height:24,borderRadius:5,background:{1:"#FFB80020",2:"#C0C0C020",3:"#CD7F3220"}[b.rank]||"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:{1:"#FFB800",2:"#C0C0C0",3:"#CD7F32"}[b.rank]||C.sub,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.rank}</div>
                <div style={{width:34,height:34,borderRadius:8,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:b.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.logo}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.name}</span>
                    {b.trending&&<Ic n="up" size={11} color="#00D97E" sw={2}/>}
                  </div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{b.collabs} collabs</div>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.impressions}</div>
                  <div style={{fontSize:10,fontWeight:700,color:b.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{b.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RISING ATHLETES ───────────────────────────────────────────── */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:3,height:18,background:"#00D97E",borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Rising Athletes</span>
          </div>
          <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Engagement outpacing follower count — the metric brands actually care about</div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {RISING_ATHLETES.map((a,i)=>(
              <div key={a.name} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 12px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {a.locked&&<ProBlur/>}
                {/* Avatar */}
                <div style={{width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${a.color}55,${a.color}22)`,border:`1.5px solid ${a.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.avatar}</div>
                {/* Info */}
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                    <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.name}</span>
                    <div style={{background:a.badge==="Breakout"?"rgba(0,217,126,0.15)":"rgba(255,184,0,0.15)",border:`1px solid ${a.badge==="Breakout"?"rgba(0,217,126,0.3)":"rgba(255,184,0,0.3)"}`,borderRadius:4,padding:"1px 6px"}}>
                      <span style={{fontSize:8,fontWeight:800,color:a.badge==="Breakout"?C.green:C.gold,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{a.badge.toUpperCase()}</span>
                    </div>
                  </div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{a.sport} · {a.school} · {a.followers} followers</div>
                  {/* Mini sparkline */}
                  <div style={{marginTop:6,height:20,position:"relative"}}>
                    <svg width="100%" height="20" viewBox="0 0 120 20" preserveAspectRatio="none">
                      <polyline
                        points={a.trend.map((v,j)=>`${j*(120/5)},${20-((v/16)*18)}`).join(" ")}
                        fill="none" stroke={a.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                      />
                      <circle cx={120} cy={20-((a.trend[5]/16)*18)} r="2.5" fill={a.color}/>
                    </svg>
                  </div>
                </div>
                {/* Stats */}
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:15,fontWeight:900,color:C.green,fontFamily:"'Barlow Condensed',sans-serif"}}>{a.engRate}</div>
                  <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>eng rate</div>
                  <div style={{fontSize:10,fontWeight:700,color:C.green,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{a.engVsAvg} vs avg</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SPORT BENCHMARKS ──────────────────────────────────────────── */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:3,height:18,background:C.cyan,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Sport Benchmarks</span>
          </div>
          <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Average engagement and impressions per collab by sport — know where you stand</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {SPORT_BENCHMARKS.map((s,i)=>{
              const barW = (parseFloat(s.avgEng)/14)*100;
              return (
                <div key={s.sport} style={{background:C.surface,border:`1px solid ${s.color}25`,borderRadius:12,padding:"13px 16px",position:"relative",overflow:"hidden"}}>
                  {s.locked&&<ProBlur/>}
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${s.color},transparent)`}}/>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                    <div>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.sport}</div>
                      <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{s.athletes.toLocaleString()} athletes · Top brand: {s.topBrand}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6}}>avg impressions</div>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.avgImpr}</div>
                    </div>
                  </div>
                  {/* Engagement bar */}
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{flex:1,height:6,borderRadius:3,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${barW}%`,background:s.color,borderRadius:3,transition:"width .6s ease"}}/>
                    </div>
                    <div style={{flexShrink:0,display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:14,fontWeight:900,color:s.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{s.avgEng}</span>
                      <span style={{fontSize:10,fontWeight:700,color:s.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{s.change}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── CONFERENCE RANKINGS ───────────────────────────────────────── */}
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:3,height:18,background:C.gold,borderRadius:2}}/>
            <span style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Conference Rankings</span>
          </div>
          <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Which conferences are producing the most brand partnership activity</div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",padding:6}}>
            {CONFERENCE_RANKINGS.map((c,i)=>(
              <div key={c.conf} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:i%2===0?"rgba(255,255,255,0.015)":"transparent",borderRadius:8,position:"relative"}}>
                {c.locked&&<ProBlur/>}
                {/* Rank */}
                <div style={{width:24,height:24,borderRadius:5,background:{1:"#FFB80020",2:"#C0C0C020",3:"#CD7F3220"}[c.rank]||"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:{1:"#FFB800",2:"#C0C0C0",3:"#CD7F32"}[c.rank]||C.sub,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{c.rank}</div>
                {/* Conf badge */}
                <div style={{width:46,height:46,borderRadius:10,background:`${c.color}22`,border:`1.5px solid ${c.color}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{fontSize:11,fontWeight:900,color:c.color,fontFamily:"'Barlow Condensed',sans-serif",textAlign:"center",lineHeight:1.1}}>{c.conf}</span>
                </div>
                {/* Info */}
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:2}}>{c.conf} Conference</div>
                  <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{c.topSchool} leads · {c.topSport}</div>
                  {/* Mini impression bar */}
                  <div style={{marginTop:5,height:3,borderRadius:2,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${(parseFloat(c.impressions)/900)*100}%`,background:`linear-gradient(90deg,${c.color},${c.color}88)`,borderRadius:2}}/>
                  </div>
                </div>
                {/* Stats */}
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{c.impressions}</div>
                  <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{c.collabs.toLocaleString()} collabs</div>
                  <div style={{fontSize:10,fontWeight:700,color:c.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif",marginTop:2}}>{c.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
const SearchPage = () => {
  const [q,setQ]=useState("");
  const [team,setTeam]=useState(null);
  const filtered=TEAMS.filter(t=>!q||t.name.toLowerCase().includes(q.toLowerCase())||t.sport.toLowerCase().includes(q.toLowerCase()));
  const roster={
    "oregon":[ {name:"Alyssa Nix",pos:"C",yr:"Sr",av:"AN",impressions:"8.4M",collabs:6,change:"+28%",trending:true},{name:"Terra McGowan",pos:"P",yr:"Jr",av:"TM",impressions:"5.1M",collabs:4,change:"+11%",trending:false},{name:"Hailey Decker",pos:"SS",yr:"Sr",av:"HD",impressions:"4.8M",collabs:5,change:"+6%",trending:false},{name:"Jenna Doyle",pos:"1B",yr:"So",av:"JD",impressions:"3.9M",collabs:3,change:"-2%",trending:false,locked:true} ],
    "alabama":[ {name:"Bryce Young",pos:"QB",yr:"Sr",av:"BY",impressions:"31.2M",collabs:3,change:"+9%",trending:true},{name:"Will Anderson Jr.",pos:"DE",yr:"Jr",av:"WA",impressions:"18.4M",collabs:4,change:"+14%",trending:true},{name:"Jahmyr Gibbs",pos:"RB",yr:"Jr",av:"JG",impressions:"12.1M",collabs:2,change:"+7%",trending:false},{name:"Jalen Milroe",pos:"QB",yr:"So",av:"JM",impressions:"9.8M",collabs:3,change:"+22%",trending:true,locked:true} ],
    "lsu":[ {name:"Livvy Dunne",pos:"All-Around",yr:"Jr",av:"LD",impressions:"48.1M",collabs:6,change:"+31%",trending:true},{name:"Haleigh Bryant",pos:"All-Around",yr:"Sr",av:"HB",impressions:"14.2M",collabs:3,change:"+8%",trending:false},{name:"KJ Johnson",pos:"Floor",yr:"Jr",av:"KJ",impressions:"8.7M",collabs:2,change:"+18%",trending:true,locked:true} ],
    "uconn":[ {name:"Paige Bueckers",pos:"G",yr:"Jr",av:"PB",impressions:"22.7M",collabs:5,change:"-4%",trending:false},{name:"Aaliyah Edwards",pos:"F",yr:"Sr",av:"AE",impressions:"9.4M",collabs:3,change:"+12%",trending:true},{name:"Ice Brady",pos:"G",yr:"Fr",av:"IB",impressions:"7.2M",collabs:4,change:"+54%",trending:true,locked:true} ],
  };
  return (
    <div>
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.2),rgba(255,77,0,0.12))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:8,padding:"5px 13px",fontSize:11,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,cursor:"pointer"}}>UPGRADE →</div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,background:C.surface,border:"1px solid rgba(255,255,255,0.1)",borderRadius:12,padding:"10px 14px",marginBottom:13}}>
          <Ic n="search" size={14} color={C.sub} sw={1.5}/>
          <input value={q} onChange={e=>{setQ(e.target.value);setTeam(null);}} placeholder="Search teams, athletes, sports..." style={{background:"none",border:"none",flex:1,fontSize:13,color:"#FFF",fontFamily:"'Barlow',sans-serif",outline:"none"}}/>
          {q&&<button onClick={()=>setQ("")} style={{background:"none",border:"none",cursor:"pointer",display:"flex"}}><Ic n="x" size={12} color={C.sub} sw={2}/></button>}
        </div>
      </div>
      <div style={{padding:"14px 14px 100px"}}>
        {team?(
          <div>
            <button onClick={()=>setTeam(null)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:"0 0 14px",color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← Back to Search</button>
            <div style={{background:`linear-gradient(135deg,${team.color}18,rgba(255,255,255,0.02))`,border:`1px solid ${team.color}30`,borderRadius:16,padding:18,marginBottom:18,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${team.color},${team.accent}55)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
                <div style={{width:48,height:48,borderRadius:10,background:team.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:900,color:team.accent,fontFamily:"'Barlow Condensed',sans-serif"}}>{team.logo}</div>
                <div>
                  <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{team.name}</div>
                  <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{team.conference} · {team.active}/{team.total} athletes active</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                {[{l:"Collabs",v:team.collabs},{l:"Impressions",v:team.impressions},{l:"Avg Eng",v:team.eng}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
              </div>
            </div>
            <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Roster</div>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {(roster[team.id]||[]).map(a=>(
                <div key={a.name} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:13,position:"relative",overflow:"hidden"}}>
                  {a.locked&&<ProBlur/>}
                  <div style={{display:"flex",alignItems:"center",gap:9}}>
                    <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${team.color}55,${team.color}22)`,border:`1.5px solid ${team.color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{a.av}</div>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",alignItems:"center",gap:5}}>
                        <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.name}</span>
                        {a.trending&&<Ic n="fire" size={11} color="#FF4D00" sw={1.5}/>}
                      </div>
                      <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{a.pos} · {a.yr}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{a.impressions}</div>
                      <div style={{fontSize:10,fontWeight:700,color:a.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{a.change}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ):(
          <div>
            {!q&&<div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Featured Programs</div>}
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              {filtered.map(t=>(
                <div key={t.id} onClick={()=>setTeam(t)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:15,cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${t.color},${t.accent}44)`}}/>
                  <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
                    <div style={{width:44,height:44,borderRadius:9,background:t.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:900,color:t.accent,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{t.logo}</div>
                    <div>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{t.name}</div>
                      <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{t.conference} · {t.sport}</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                    {[{l:"Collabs",v:t.collabs},{l:"Impressions",v:t.impressions},{l:"Avg Eng",v:t.eng}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
                  </div>
                  <div style={{marginTop:11,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{t.active} of {t.total} athletes with active collabs</span>
                    <span style={{fontSize:10,fontWeight:800,color:C.cyan,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>VIEW ROSTER →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── BRANDS PAGE ──────────────────────────────────────────────────────────────
const BrandsPage = () => {
  const [mode,setMode]=useState("browse");
  const [view,setView]=useState(null);
  const [pickA,setPickA]=useState(null);
  const [pickB,setPickB]=useState(null);
  const [picking,setPicking]=useState(null);

  const startCompare=()=>{setMode("compare");setPickA(null);setPickB(null);setPicking("A");};
  const pickBrand=(b)=>{
    if(picking==="A"){setPickA(b);setPicking("B");}
    else{setPickB(b);setPicking(null);setMode("result");}
  };

  return (
    <div>
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.2),rgba(255,77,0,0.12))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:8,padding:"5px 13px",fontSize:11,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,cursor:"pointer"}}>UPGRADE →</div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,marginBottom:12}}>BRANDS</div>
        <div style={{display:"flex",gap:8,paddingBottom:13}}>
          {["browse","compare"].map(m=>(
            <button key={m} onClick={()=>{setMode(m);if(m==="compare"){setPickA(null);setPickB(null);setPicking("A");}setView(null);}} style={{background:mode===m&&!view?"rgba(123,47,255,0.18)":C.surface,border:`1px solid ${mode===m&&!view?"rgba(123,47,255,0.45)":C.border}`,borderRadius:20,padding:"5px 16px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,color:mode===m&&!view?"#A78BFF":C.sub,cursor:"pointer",textTransform:"uppercase"}}>
              {m==="browse"?"Browse":"Compare"}
            </button>
          ))}
        </div>
      </div>
      <div style={{padding:"14px 14px 100px"}}>
        {/* BROWSE */}
        {mode==="browse"&&!view&&(
          <div>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.1),rgba(255,77,0,0.07))",border:"1px solid rgba(123,47,255,0.2)",borderRadius:14,padding:16,marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Brand Compare</div>
                <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:3}}>Head-to-head campaign analytics</div>
              </div>
              <button onClick={startCompare} style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:9,padding:"9px 16px",fontSize:11,fontWeight:800,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",cursor:"pointer",border:"none"}}>Start →</button>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              {BRANDS_ALL.map(b=>(
                <div key={b.id} onClick={()=>setView(b)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:15,cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${b.color}88,transparent)`}}/>
                  <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
                    <div style={{width:46,height:46,borderRadius:10,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:900,color:b.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.logo}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.name}</div>
                      <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{b.sports.join(" · ")}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.impressions}</div>
                      <div style={{fontSize:10,fontWeight:700,color:b.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow',sans-serif"}}>{b.change}</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                    {[{l:"Collabs",v:b.collabs},{l:"Avg Eng",v:b.avgEng},{l:"Platforms",v:Object.keys(b.platforms).length}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* BRAND DETAIL */}
        {mode==="browse"&&view&&(
          <div>
            <button onClick={()=>setView(null)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:"0 0 14px",color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← All Brands</button>
            <div style={{background:`linear-gradient(135deg,${view.color}18,rgba(255,255,255,0.02))`,border:`1px solid ${view.color}30`,borderRadius:16,padding:18,marginBottom:18,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${view.color},transparent)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                <div style={{width:56,height:56,borderRadius:12,background:view.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:900,color:view.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{view.logo}</div>
                <div>
                  <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{view.name}</div>
                  <div style={{fontSize:10,color:C.sub,marginTop:2,fontFamily:"'Barlow',sans-serif"}}>{view.sports.join(" · ")}</div>
                  <div style={{fontSize:11,fontWeight:700,color:view.change.startsWith("+")?"#00D97E":"#FF4D6A",fontFamily:"'Barlow Condensed',sans-serif",marginTop:3}}>{view.change} this month</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                {[{l:"Collabs",v:view.collabs},{l:"Impressions",v:view.impressions},{l:"Avg Eng",v:view.avgEng}].map(s=><StatBox key={s.l} label={s.l} value={s.v}/>)}
              </div>
            </div>
            <div style={{marginBottom:18}}>
              <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Platform Mix</div>
              <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
                {Object.entries(view.platforms).map(([k,v])=>(
                  <div key={k} style={{marginBottom:8}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                      <span style={{fontSize:10,color:C.mid,fontFamily:"'Barlow',sans-serif",textTransform:"capitalize"}}>{k}</span>
                      <span style={{fontSize:10,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{v}%</span>
                    </div>
                    <div style={{height:5,borderRadius:3,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${v}%`,background:PLC[k]||"#888",borderRadius:3}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={startCompare} style={{width:"100%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",border:"none",borderRadius:12,padding:"13px 0",fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer"}}>Compare {view.name} vs Another Brand</button>
          </div>
        )}
        {/* COMPARE PICK */}
        {mode==="compare"&&(
          <div>
            <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.1),rgba(0,194,255,0.07))",border:"1px solid rgba(123,47,255,0.2)",borderRadius:14,padding:16,marginBottom:20,textAlign:"center"}}>
              <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>{picking==="A"?"Pick Brand A":`${pickA?.name} vs...`}</div>
              {pickA&&(
                <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginTop:10}}>
                  <div style={{width:34,height:34,borderRadius:8,background:pickA.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:pickA.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA.logo}</div>
                  <span style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA.name}</span>
                  <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>VS</div>
                  <span style={{fontSize:14,fontWeight:800,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif"}}>???</span>
                </div>
              )}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {BRANDS_ALL.filter(b=>b.id!==pickA?.id).map(b=>(
                <div key={b.id} onClick={()=>pickBrand(b)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:14,cursor:"pointer",display:"flex",alignItems:"center",gap:11}}>
                  <div style={{width:40,height:40,borderRadius:8,background:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:b.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{b.logo}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{b.name}</div>
                    <div style={{fontSize:10,color:C.sub,marginTop:2}}>{b.collabs} collabs · {b.impressions}</div>
                  </div>
                  <Ic n="arrow" size={16} color={C.sub} sw={1.5}/>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* COMPARE RESULT */}
        {mode==="result"&&pickA&&pickB&&(
          <div>
            <button onClick={()=>{setMode("browse");setPickA(null);setPickB(null);}} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:"0 0 14px",color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← Back to Brands</button>
            <div style={{background:`linear-gradient(135deg,${pickA.color}14,${pickB.color}14)`,border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,padding:18,marginBottom:16,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,width:"50%",height:3,background:pickA.color}}/>
              <div style={{position:"absolute",top:0,right:0,width:"50%",height:3,background:pickB.color}}/>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{textAlign:"center",flex:1}}>
                  <div style={{width:52,height:52,borderRadius:12,background:pickA.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:900,color:pickA.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",margin:"0 auto 7px"}}>{pickA.logo}</div>
                  <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA.name}</div>
                </div>
                <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>VS</div>
                <div style={{textAlign:"center",flex:1}}>
                  <div style={{width:52,height:52,borderRadius:12,background:pickB.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:900,color:pickB.colorAlt||"#FFF",fontFamily:"'Barlow Condensed',sans-serif",margin:"0 auto 7px"}}>{pickB.logo}</div>
                  <div style={{fontSize:13,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickB.name}</div>
                </div>
              </div>
            </div>
            {/* Metrics comparison */}
            <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"6px 16px 10px",marginBottom:14}}>
              {[{l:"Collabs",a:pickA.collabs,b:pickB.collabs},{l:"Impressions",a:parseFloat(pickA.impressions),b:parseFloat(pickB.impressions)},{l:"Avg Eng",a:parseFloat(pickA.avgEng),b:parseFloat(pickB.avgEng)},{l:"Growth",a:parseFloat(pickA.change),b:parseFloat(pickB.change)}].map((row,i)=>{
                const aWins=row.a>=row.b;
                const total=row.a+row.b||1;
                return (
                  <div key={row.l} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 0",borderBottom:i<3?"1px solid rgba(255,255,255,0.04)":"none"}}>
                    <div style={{flex:1,textAlign:"right"}}>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickA[["collabs","impressions","avgEng","change"][i]]}</div>
                      {aWins&&<div style={{fontSize:8,fontWeight:800,color:pickA.color,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.7}}>▲ LEADS</div>}
                    </div>
                    <div style={{width:90,textAlign:"center",flexShrink:0}}>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:.7}}>{row.l}</div>
                      <div style={{height:4,borderRadius:2,background:"rgba(255,255,255,0.06)",marginTop:4,position:"relative",overflow:"hidden"}}>
                        <div style={{position:"absolute",left:0,top:0,bottom:0,width:`${(row.a/total)*100}%`,background:pickA.color}}/>
                      </div>
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{pickB[["collabs","impressions","avgEng","change"][i]]}</div>
                      {!aWins&&<div style={{fontSize:8,fontWeight:800,color:pickB.color,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.7}}>▲ LEADS</div>}
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Winner */}
            <div style={{background:"linear-gradient(135deg,rgba(255,184,0,0.1),rgba(255,184,0,0.05))",border:"1px solid rgba(255,184,0,0.25)",borderRadius:14,padding:16,textAlign:"center",marginBottom:14}}>
              <div style={{fontSize:11,color:C.gold,fontFamily:"'Barlow Condensed',sans-serif",fontWeight:800,letterSpacing:1,marginBottom:6}}>OVERALL EDGE</div>
              {(()=>{const aS=parseFloat(pickA.impressions)+parseFloat(pickA.avgEng)*10+pickA.collabs;const bS=parseFloat(pickB.impressions)+parseFloat(pickB.avgEng)*10+pickB.collabs;const w=aS>=bS?pickA:pickB;return(<div><div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>{w.name}</div><div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>leads on impressions + engagement efficiency</div></div>);})()}
            </div>
            <button onClick={()=>{setMode("compare");setPickA(null);setPickB(null);setPicking("A");}} style={{width:"100%",background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 0",fontSize:12,fontWeight:800,color:C.mid,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",cursor:"pointer"}}>Compare Different Brands</button>
          </div>
        )}
      </div>
    </div>
  );
};



// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
const ProfilePage = ({ role, onBack }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const ROLES = {
    fan:    { label:"Sports Fan",        color:"#7B2FFF", icon:"feed",      plan:"Free",    badge:null },
    brand:  { label:"Brand / Agency",    color:"#FF4D00", icon:"tag",       plan:"Pro",     badge:"BRAND VERIFIED" },
    agent:  { label:"Agent / Advisor",   color:"#00D97E", icon:"shield",    plan:"Elite",   badge:"AGENCY VERIFIED" },
    school: { label:"Athletic Dept.",    color:"#00C2FF", icon:"search",    plan:"Elite",   badge:"INSTITUTION VERIFIED" },
  };

  const r = ROLES[role] || ROLES.fan;
  const isFree = r.plan === "Free";

  // ── Linked accounts ────────────────────────────────────────────────────────
  const PLC2 = {instagram:"#E1306C",tiktok:"#FFFFFF",youtube:"#FF0000",twitter:"#1DA1F2"};
  const PLI2 = {
    instagram:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>,
    tiktok:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/></svg>,
    youtube:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="3"/><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"/></svg>,
    twitter:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>,
  };
  const DEFAULT_LINKED = {
    fan:    [{platform:"instagram",handle:"@demo_fan",      followers:"2.4K", collabs:0,  syncedAgo:"2h",  status:"live"}],
    brand:  [{platform:"instagram",handle:"@yourbrand",     followers:"48K",  collabs:34, syncedAgo:"1h",  status:"live"},{platform:"twitter",handle:"@yourbrand",followers:"12K",collabs:8,syncedAgo:"3h",status:"live"}],
    agent:  [{platform:"instagram",handle:"@agencypage",    followers:"8.2K", collabs:0,  syncedAgo:"5h",  status:"stale"}],
    school: [{platform:"instagram",handle:"@athleticdept",  followers:"92K",  collabs:94, syncedAgo:"1h",  status:"live"},{platform:"twitter",handle:"@athleticdept",followers:"44K",collabs:28,syncedAgo:"2h",status:"live"}],
    athlete:[{platform:"instagram",handle:"@yourhandle",    followers:"142K", collabs:12, syncedAgo:"30m", status:"live"},{platform:"tiktok",handle:"@yourhandle",followers:"89K",collabs:8,syncedAgo:"1h",status:"live"}],
  };
  const [linkedAccounts, setLinkedAccounts] = useState(DEFAULT_LINKED[role]||DEFAULT_LINKED.fan);
  const [confirmUnlink, setConfirmUnlink] = useState(null);
  const [addingPlatform, setAddingPlatform] = useState(null);
  const unlink = (platform) => { setLinkedAccounts(prev=>prev.filter(a=>a.platform!==platform)); setConfirmUnlink(null); };
  const addAccount = (platform) => {
    setAddingPlatform(platform);
    setTimeout(()=>{
      setLinkedAccounts(prev=>[...prev,{platform,handle:"@newaccount",followers:"—",collabs:0,syncedAgo:"just now",status:"live"}]);
      setAddingPlatform(null);
    },1400);
  };
  const ALL_PLATFORMS = ["instagram","tiktok","youtube","twitter"];
  const connectedPlatforms = linkedAccounts.map(a=>a.platform);
  const availablePlatforms = ALL_PLATFORMS.filter(p=>!connectedPlatforms.includes(p));
  const STATUS_COLOR = {live:C.green, stale:C.gold, error:C.orange};

  const PLANS = {
    Free:  { color:"#4A5578", features:["Sync feed (collabs only)","Basic athlete profiles","Top 3 leaderboard rankings"], locked:["Full analytics","Roster views","Brand compare","Local brands"] },
    Pro:   { color:"#7B2FFF", features:["Everything in Free","Full athlete analytics","Complete roster views","Unlimited leaderboards","Brand campaign history","Agency leaderboard"], locked:["Brand compare engine"] },
    Elite: { color:"#FFB800", features:["Everything in Pro","Brand compare engine","Full campaign history","CSV & API export","Multi-user access","Local brand discovery"], locked:[] },
  };
  const plan = PLANS[r.plan];

  // Role-specific stats
  const STATS = {
    fan:    [ {l:"Athletes Followed",v:"12",i:"user"}, {l:"Collabs Viewed",v:"148",i:"eye"}, {l:"Brands Tracked",v:"6",i:"tag"} ],
    brand:  [ {l:"Collab Posts Tracked",v:"34",i:"clipboard"}, {l:"Total Impressions",v:"142.8M",i:"eye"}, {l:"Avg Eng Rate",v:"8.4%",i:"bar-up"} ],
    agent:  [ {l:"Athletes on Roster",v:"18",i:"user"}, {l:"Verified Profiles",v:"14",i:"award"}, {l:"Total Impressions",v:"284M",i:"eye"} ],
    school: [ {l:"Active Athletes",v:"31",i:"user"}, {l:"Total Collabs",v:"94",i:"clipboard"}, {l:"Avg Eng Rate",v:"7.3%",i:"bar-up"} ],
  };
  const stats = STATS[role] || STATS.fan;

  // Role-specific quick items
  const QUICK = {
    fan:    [ {label:"Watchlist", sub:"12 athletes · 3 new collabs", color:"#7B2FFF", i:"user"}, {label:"Saved Posts", sub:"24 collabs bookmarked", color:"#FF4D00", i:"bookmark"}, {label:"Following Brands", sub:"6 brands tracked", color:"#00C2FF", i:"tag"} ],
    brand:  [ {label:"Campaign History", sub:"34 collabs across 4 platforms", color:"#FF4D00", i:"clipboard"}, {label:"Top Athletes", sub:"Travis Pastrana · Oliver Solberg", color:"#00D100", i:"award"}, {label:"Agency Access", sub:"2 agencies linked", color:"#7B2FFF", i:"shield"} ],
    agent:  [ {label:"Client Roster", sub:"18 athletes · 14 verified", color:"#00D97E", i:"user"}, {label:"Agency Profile", sub:"Verified · Last updated today", color:"#7B2FFF", i:"shield"}, {label:"Deal Activity", sub:"7 active campaigns this month", color:"#FFB800", i:"zap"} ],
    school: [ {label:"Roster Overview", sub:"31 of 85 athletes active", color:"#00C2FF", i:"user"}, {label:"Top Performer", sub:"Bryce Young · 31.2M impressions", color:"#9E1B32", i:"award"}, {label:"Conference Rank", sub:"#1 in SEC this month", color:"#FFB800", i:"crown"} ],
  };
  const quick = QUICK[role] || QUICK.fan;

  return (
    <div style={{background:C.bg, minHeight:"100vh", paddingBottom:100}}>
      {/* Header */}
      <div style={{padding:"16px 16px 0", background:"rgba(7,9,15,0.97)", position:"sticky", top:0, zIndex:50, backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14}}>
          <div style={{display:"flex", alignItems:"center", gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <button onClick={()=>setActiveTab("settings")} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
            <Ic n="settings" size={20} color={activeTab==="settings"?"#A78BFF":C.sub} sw={1.5}/>
          </button>
        </div>
        {/* Tab bar */}
        <div style={{display:"flex",gap:0}}>
          {["overview","accounts","plan","activity"].map(t=>(
            <button key={t} onClick={()=>setActiveTab(t)} style={{background:"none",border:"none",padding:"8px 12px 12px",fontSize:10,fontWeight:800,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase",color:activeTab===t?"#FFF":C.sub,borderBottom:activeTab===t?"2px solid #FF4D00":"2px solid transparent",cursor:"pointer"}}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{padding:"20px 16px 0"}}>

        {/* ── OVERVIEW TAB ── */}
        {activeTab==="overview" && (
          <div>
            {/* Profile card */}
            <div style={{background:`linear-gradient(135deg,${r.color}18,rgba(255,255,255,0.02))`, border:`1px solid ${r.color}35`, borderRadius:18, padding:20, marginBottom:20, position:"relative", overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${r.color},${r.color}44)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
                {/* Avatar */}
                <div style={{width:60,height:60,borderRadius:"50%",background:`linear-gradient(135deg,${r.color}66,${r.color}33)`,border:`2px solid ${r.color}66`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n={r.icon} size={26} color="white" sw={1.5}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Demo User</div>
                  <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>demo@sync.com</div>
                  <div style={{display:"flex",alignItems:"center",gap:7,marginTop:6}}>
                    <div style={{background:`${r.color}20`,border:`1px solid ${r.color}40`,borderRadius:6,padding:"3px 9px"}}>
                      <span style={{fontSize:9,fontWeight:800,color:r.color,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{r.label.toUpperCase()}</span>
                    </div>
                    {r.badge && (
                      <div style={{background:"rgba(0,217,126,0.12)",border:"1px solid rgba(0,217,126,0.3)",borderRadius:6,padding:"3px 9px",display:"flex",alignItems:"center",gap:4}}>
                        <Ic n="check" size={8} color="#00D97E" sw={2.5}/>
                        <span style={{fontSize:9,fontWeight:800,color:"#00D97E",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{r.badge}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {/* Stats */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                {stats.map(s=>(
                  <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:9,padding:"10px 8px",textAlign:"center"}}>
                    <div style={{display:"flex",justifyContent:"center",marginBottom:4}}><Ic n={s.i} size={12} color={r.color} sw={1.5}/></div>
                    <div style={{fontSize:15,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
                    <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2,lineHeight:1.2}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Plan badge */}
            <div onClick={()=>setActiveTab("plan")} style={{background:isFree?"rgba(255,255,255,0.025)":r.plan==="Elite"?"rgba(255,184,0,0.08)":"rgba(123,47,255,0.08)", border:`1px solid ${isFree?"rgba(255,255,255,0.07)":r.plan==="Elite"?"rgba(255,184,0,0.25)":"rgba(123,47,255,0.25)"}`, borderRadius:12, padding:"12px 16px", marginBottom:18, display:"flex", alignItems:"center", gap:12, cursor:"pointer"}}>
              <div style={{width:36,height:36,borderRadius:9,background:isFree?"rgba(255,255,255,0.05)":`${plan.color}22`,border:`1px solid ${plan.color}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Ic n="crown" size={16} color={plan.color} sw={1.5}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{r.plan} Plan</div>
                <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{isFree?"Upgrade to unlock full analytics":"All features unlocked"}</div>
              </div>
              {isFree ? (
                <div style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:8,padding:"6px 12px",fontSize:10,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,flexShrink:0}}>UPGRADE</div>
              ) : (
                <Ic n="chevron-r" size={14} color={C.sub} sw={1.5}/>
              )}
            </div>

            {/* Linked accounts summary */}
            <div style={{marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase"}}>Linked Accounts</div>
                <button onClick={()=>setActiveTab("accounts")} style={{background:"none",border:"none",cursor:"pointer",fontSize:10,fontWeight:700,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>MANAGE →</button>
              </div>
              {linkedAccounts.length>0 ? (
                <div style={{display:"flex",flexDirection:"column",gap:7}}>
                  {linkedAccounts.map(acc=>(
                    <div key={acc.platform} style={{background:C.surface,border:`1px solid ${PLC2[acc.platform]}22`,borderRadius:12,padding:"11px 14px",display:"flex",alignItems:"center",gap:10}}>
                      <div style={{width:36,height:36,borderRadius:9,background:`${PLC2[acc.platform]}18`,border:`1px solid ${PLC2[acc.platform]}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:PLC2[acc.platform]}}>
                        {PLI2[acc.platform]}
                      </div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{acc.handle}</div>
                        <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1,textTransform:"capitalize"}}>{acc.platform} · {acc.followers} followers</div>
                      </div>
                      <div style={{textAlign:"right",flexShrink:0}}>
                        <div style={{display:"flex",alignItems:"center",gap:5,justifyContent:"flex-end",marginBottom:3}}>
                          <div style={{width:6,height:6,borderRadius:"50%",background:STATUS_COLOR[acc.status],boxShadow:`0 0 5px ${STATUS_COLOR[acc.status]}`}}/>
                          <span style={{fontSize:9,color:STATUS_COLOR[acc.status],fontFamily:"'Barlow',sans-serif",fontWeight:700,textTransform:"uppercase",letterSpacing:.6}}>{acc.status==="live"?"Live":"Stale"}</span>
                        </div>
                        <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{acc.collabs} collabs · synced {acc.syncedAgo}</div>
                      </div>
                    </div>
                  ))}
                  {availablePlatforms.length>0&&(
                    <button onClick={()=>setActiveTab("accounts")} style={{background:"rgba(255,255,255,0.025)",border:`2px dashed ${C.border}`,borderRadius:12,padding:"10px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
                      <Ic n="plus" size={14} color={C.sub} sw={2}/>
                      <span style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>Connect {availablePlatforms[0].charAt(0).toUpperCase()+availablePlatforms[0].slice(1)}{availablePlatforms.length>1?` + ${availablePlatforms.length-1} more`:""}</span>
                    </button>
                  )}
                </div>
              ) : (
                <div onClick={()=>setActiveTab("accounts")} style={{background:C.surface,border:`2px dashed ${C.border}`,borderRadius:12,padding:"18px 16px",textAlign:"center",cursor:"pointer"}}>
                  <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><Ic n="link" size={24} color={C.sub} sw={1.2}/></div>
                  <div style={{fontSize:13,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>No accounts connected</div>
                  <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>Tap to connect your social accounts</div>
                </div>
              )}
            </div>

            {/* Quick access cards */}
            <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:10}}>Quick Access</div>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:20}}>
              {quick.map(item=>(
                <div key={item.label} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"13px 16px",display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}>
                  <div style={{width:38,height:38,borderRadius:9,background:`${item.color}18`,border:`1px solid ${item.color}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <Ic n={item.i} size={16} color={item.color} sw={1.5}/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{item.label}</div>
                    <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{item.sub}</div>
                  </div>
                  <Ic n="chevron-r" size={14} color={C.sub} sw={1.5}/>
                </div>
              ))}
            </div>

            {/* Sign out */}
            <button style={{width:"100%",background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:12,padding:"13px 0",display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer"}}>
              <Ic n="logout" size={15} color={C.sub} sw={1.5}/>
              <span style={{fontSize:12,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>Sign Out</span>
            </button>
          </div>
        )}

        {/* ── ACCOUNTS TAB ── */}
        {activeTab==="accounts" && (
          <div>
            {/* Header */}
            <div style={{marginBottom:20}}>
              <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:4}}>Linked Accounts</div>
              <div style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>Manage the social accounts connected to your Sync profile.</div>
            </div>

            {/* Connected accounts */}
            {linkedAccounts.length>0&&(
              <div style={{marginBottom:22}}>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Connected · {linkedAccounts.length} account{linkedAccounts.length!==1?"s":""}</div>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {linkedAccounts.map(acc=>(
                    <div key={acc.platform} style={{background:C.surface,border:`1px solid ${PLC2[acc.platform]}25`,borderRadius:14,padding:"14px 16px",position:"relative",overflow:"hidden"}}>
                      <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${PLC2[acc.platform]},${PLC2[acc.platform]}44)`}}/>
                      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                        <div style={{width:44,height:44,borderRadius:11,background:`${PLC2[acc.platform]}18`,border:`1px solid ${PLC2[acc.platform]}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:PLC2[acc.platform]}}>
                          {PLI2[acc.platform]}
                        </div>
                        <div style={{flex:1}}>
                          <div style={{fontSize:15,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{acc.handle}</div>
                          <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2,textTransform:"capitalize"}}>{acc.platform} · {acc.followers} followers</div>
                        </div>
                        {confirmUnlink===acc.platform ? (
                          <div style={{display:"flex",gap:6,flexShrink:0}}>
                            <button onClick={()=>unlink(acc.platform)} style={{background:"rgba(255,77,106,0.15)",border:"1px solid rgba(255,77,106,0.3)",borderRadius:7,padding:"5px 10px",cursor:"pointer",fontSize:10,fontWeight:700,color:"#FF4D6A",fontFamily:"'Barlow Condensed',sans-serif"}}>Remove</button>
                            <button onClick={()=>setConfirmUnlink(null)} style={{background:"rgba(255,255,255,0.06)",border:`1px solid ${C.border}`,borderRadius:7,padding:"5px 10px",cursor:"pointer",fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif"}}>Cancel</button>
                          </div>
                        ) : (
                          <button onClick={()=>setConfirmUnlink(acc.platform)} style={{background:"none",border:"none",cursor:"pointer",padding:4,flexShrink:0}}>
                            <Ic n="x" size={14} color="#3A4060" sw={2}/>
                          </button>
                        )}
                      </div>
                      {/* Metrics strip */}
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                        {[{l:"Collabs Tracked",v:acc.collabs},{l:"Last Synced",v:acc.syncedAgo},{l:"Sync Status",v:acc.status}].map((s,i)=>(
                          <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:8,padding:"8px 8px",textAlign:"center"}}>
                            <div style={{fontSize:13,fontWeight:900,color:i===2?STATUS_COLOR[acc.status]:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",textTransform:i===2?"capitalize":"none"}}>{s.v}</div>
                            <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2}}>{s.l}</div>
                          </div>
                        ))}
                      </div>
                      {acc.status==="stale"&&(
                        <div style={{marginTop:10,display:"flex",alignItems:"center",gap:7,padding:"8px 10px",background:"rgba(255,184,0,0.08)",border:"1px solid rgba(255,184,0,0.2)",borderRadius:8}}>
                          <Ic n="alert" size={13} color={C.gold} sw={1.5}/>
                          <span style={{fontSize:11,color:C.gold,fontFamily:"'Barlow',sans-serif"}}>Data is more than 24h old — tap to resync</span>
                          <button style={{marginLeft:"auto",background:"rgba(255,184,0,0.15)",border:"1px solid rgba(255,184,0,0.3)",borderRadius:6,padding:"3px 9px",cursor:"pointer",fontSize:9,fontWeight:800,color:C.gold,fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>SYNC NOW</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add new accounts */}
            {availablePlatforms.length>0&&(
              <div style={{marginBottom:22}}>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Add Account</div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {availablePlatforms.map(p=>(
                    <button key={p} onClick={()=>addAccount(p)} disabled={addingPlatform===p}
                      style={{background:`${PLC2[p]}08`,border:`1px solid ${PLC2[p]}22`,borderRadius:12,padding:"13px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:12,transition:"all .2s",textAlign:"left"}}>
                      <div style={{width:40,height:40,borderRadius:10,background:`${PLC2[p]}18`,border:`1px solid ${PLC2[p]}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:PLC2[p]}}>
                        {PLI2[p]}
                      </div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:13,fontWeight:800,color:"#C0C8D0",fontFamily:"'Barlow Condensed',sans-serif",textTransform:"capitalize"}}>{p}</div>
                        <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{addingPlatform===p?"Connecting...":"Tap to connect"}</div>
                      </div>
                      {addingPlatform===p ? (
                        <div style={{width:18,height:18,borderRadius:"50%",border:`2px solid ${PLC2[p]}33`,borderTop:`2px solid ${PLC2[p]}`,animation:"spin .8s linear infinite",flexShrink:0}}/>
                      ) : (
                        <div style={{width:28,height:28,borderRadius:7,background:`${PLC2[p]}18`,border:`1px solid ${PLC2[p]}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                          <Ic n="plus" size={14} color={PLC2[p]} sw={2}/>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Privacy note */}
            <div style={{background:"rgba(255,255,255,0.02)",border:`1px solid ${C.border}`,borderRadius:12,padding:"13px 16px",display:"flex",alignItems:"flex-start",gap:10}}>
              <Ic n="shield" size={15} color={C.sub} sw={1.5}/>
              <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.6}}>
                Sync reads public post data and basic profile info only. We never post on your behalf or store your login credentials. Disconnect any account at any time.
              </div>
            </div>
          </div>
        )}

        {/* ── PLAN TAB ── */}
        {activeTab==="plan" && (
          <div>
            {/* Current plan hero */}
            <div style={{background:`linear-gradient(135deg,${plan.color}18,rgba(255,255,255,0.02))`, border:`1px solid ${plan.color}35`, borderRadius:16, padding:20, marginBottom:20, position:"relative", overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${plan.color},${plan.color}44)`}}/>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
                <div style={{width:48,height:48,borderRadius:12,background:`${plan.color}22`,border:`1px solid ${plan.color}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n="crown" size={22} color={plan.color} sw={1.5}/>
                </div>
                <div>
                  <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{r.plan} Plan</div>
                  <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{r.plan==="Free"?"$0/month":r.plan==="Pro"?"$14/month":"$99/month"}</div>
                </div>
              </div>
              {/* Features */}
              <div style={{display:"flex",flexDirection:"column",gap:7}}>
                {plan.features.map(f=>(
                  <div key={f} style={{display:"flex",alignItems:"center",gap:8}}>
                    <Ic n="check" size={12} color={plan.color} sw={2.5}/>
                    <span style={{fontSize:12,color:"#C0C8E0",fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                  </div>
                ))}
                {plan.locked.map(f=>(
                  <div key={f} style={{display:"flex",alignItems:"center",gap:8,opacity:.4}}>
                    <Ic n="lock" size={12} color={C.sub} sw={1.8}/>
                    <span style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upgrade options — only shown if not Elite */}
            {r.plan !== "Elite" && (
              <div>
                <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Upgrade Your Plan</div>
                {r.plan==="Free" && (
                  <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.15),rgba(255,77,0,0.1))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:14,padding:18,marginBottom:10}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:12}}>
                      <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Pro</div>
                      <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif"}}><span style={{fontSize:22,fontWeight:900,color:"#FFF"}}>$14</span>/mo</div>
                    </div>
                    {["Full athlete analytics","Complete roster views","Unlimited leaderboards","Agency leaderboard","Local brand discovery"].map(f=>(
                      <div key={f} style={{display:"flex",alignItems:"center",gap:7,marginBottom:5}}>
                        <Ic n="check" size={11} color="#A78BFF" sw={2.5}/>
                        <span style={{fontSize:11,color:"#C0C8E0",fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                      </div>
                    ))}
                    <button style={{width:"100%",background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",border:"none",borderRadius:10,padding:"12px 0",fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",marginTop:14}}>
                      Start Pro — 7 Days Free →
                    </button>
                  </div>
                )}
                <div style={{background:"linear-gradient(135deg,rgba(255,184,0,0.12),rgba(255,77,0,0.08))",border:"1px solid rgba(255,184,0,0.25)",borderRadius:14,padding:18}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:12}}>
                    <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Elite</div>
                    <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif"}}><span style={{fontSize:22,fontWeight:900,color:"#FFF"}}>$99</span>/mo</div>
                  </div>
                  {["Brand compare engine","Full campaign history","CSV & API export","Multi-user access","Priority data refresh"].map(f=>(
                    <div key={f} style={{display:"flex",alignItems:"center",gap:7,marginBottom:5}}>
                      <Ic n="check" size={11} color="#FFB800" sw={2.5}/>
                      <span style={{fontSize:11,color:"#C0C8E0",fontFamily:"'Barlow',sans-serif"}}>{f}</span>
                    </div>
                  ))}
                  <button style={{width:"100%",background:"linear-gradient(135deg,#FFB800,#FF4D00)",border:"none",borderRadius:10,padding:"12px 0",fontSize:12,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",marginTop:14}}>
                    Start Elite — 7 Days Free →
                  </button>
                </div>
              </div>
            )}
            {r.plan==="Elite" && (
              <div style={{background:"rgba(255,184,0,0.06)",border:"1px solid rgba(255,184,0,0.2)",borderRadius:12,padding:16,textAlign:"center"}}>
                <Ic n="award" size={28} color="#FFB800" sw={1.2}/>
                <div style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginTop:8}}>You're on the top plan</div>
                <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:4}}>All features unlocked. Renews monthly.</div>
              </div>
            )}
          </div>
        )}

        {/* ── ACTIVITY TAB ── */}
        {activeTab==="activity" && (
          <div>
            <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Recent Activity</div>
            {[
              {action:"Viewed",  target:"Travis Pastrana's profile",    time:"2m ago",   i:"user",      c:"#00D100"},
              {action:"Compared",target:"Monster Energy vs Gatorade",   time:"8m ago",   i:"zap",       c:"#FF4D00"},
              {action:"Searched",target:"Alabama Football roster",       time:"14m ago",  i:"search",    c:"#9E1B32"},
              {action:"Viewed",  target:"LSU Gymnastics benchmarks",     time:"1h ago",   i:"chart",     c:"#461D7C"},
              {action:"Browsed", target:"Tuscaloosa local brands",       time:"1h ago",   i:"pin",       c:"#FFB800"},
              {action:"Viewed",  target:"Rising Athletes leaderboard",   time:"2h ago",   i:"bar-up",    c:"#7B2FFF"},
              {action:"Saved",   target:"Livvy Dunne collab post",       time:"3h ago",   i:"bookmark",  c:"#461D7C"},
            ].map((item,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",background:i%2===0?"rgba(255,255,255,0.015)":C.surface,borderRadius:10,marginBottom:6,border:`1px solid ${C.border}`}}>
                <div style={{width:34,height:34,borderRadius:8,background:`${item.c}18`,border:`1px solid ${item.c}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n={item.i} size={14} color={item.c} sw={1.5}/>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>
                    <span style={{fontWeight:700,color:item.c}}>{item.action} </span>
                    <span>{item.target}</span>
                  </div>
                </div>
                <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",flexShrink:0,whiteSpace:"nowrap"}}>{item.time}</div>
              </div>
            ))}
          </div>
        )}

        {/* ── SETTINGS TAB ── */}
        {activeTab==="settings" && (
          <div>
            <div style={{fontSize:10,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>Account Settings</div>
            {[
              {label:"Notifications",    sub:"Manage push and email alerts",    i:"zap",      t:"toggle", on:true},
              {label:"Email Digest",     sub:"Weekly performance summary",       i:"mail",     t:"toggle", on:true},
              {label:"Data Refresh",     sub:"How often your data updates",      i:"settings", t:"arrow"},
              {label:"Linked Accounts",  sub:"Social accounts connected",        i:"link",     t:"connect"},
              {label:"Privacy",          sub:"Control your data and visibility",  i:"shield",   t:"arrow"},
              {label:"Billing",          sub:`${r.plan} plan · Manage subscription`, i:"crown", t:"arrow"},
            ].map((item,j)=>(
              <div key={j} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"13px 16px",marginBottom:8,display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}>
                <div style={{width:36,height:36,borderRadius:9,background:"rgba(255,255,255,0.05)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Ic n={item.i} size={16} color={C.mid} sw={1.5}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{item.label}</div>
                  <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:1}}>{item.sub}</div>
                </div>
                {item.t==="toggle" ? (
                  <div style={{width:40,height:22,borderRadius:11,background:item.on?"linear-gradient(135deg,#7B2FFF,#FF4D00)":"rgba(255,255,255,0.1)",position:"relative",cursor:"pointer",flexShrink:0}}>
                    <div style={{width:18,height:18,borderRadius:"50%",background:"white",position:"absolute",top:2,left:item.on?20:2,transition:"left .2s",boxShadow:"0 1px 4px rgba(0,0,0,0.3)"}}/>
                  </div>
                ) : item.t==="connect" ? (
                  <button onClick={()=>_setShowConnect(true)} style={{background:"linear-gradient(135deg,rgba(123,47,255,0.2),rgba(255,77,0,0.1))",border:"1px solid rgba(123,47,255,0.3)",borderRadius:8,padding:"5px 11px",cursor:"pointer",fontSize:10,fontWeight:800,color:"#A78BFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,flexShrink:0}}>CONNECT</button>
                ) : (
                  <Ic n="chevron-r" size={14} color={C.sub} sw={1.5}/>
                )}
              </div>
            ))}
            <div style={{marginTop:20}}>
              <button style={{width:"100%",background:"rgba(255,77,106,0.08)",border:"1px solid rgba(255,77,106,0.2)",borderRadius:12,padding:"13px 0",display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer"}}>
                <Ic n="logout" size={15} color="#FF4D6A" sw={1.5}/>
                <span style={{fontSize:12,fontWeight:700,color:"#FF4D6A",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>Sign Out</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// ─── LOCAL BRANDS PAGE ───────────────────────────────────────────────────────
const LocalBrandsPage = () => {
  const [market, setMarket] = useState("tuscaloosa");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("Any Budget");
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState(null);

  const currentMarket = MARKETS.find(m=>m.id===market);
  const filtered = LOCAL_BRANDS.filter(b=>{
    if(b.market !== market) return false;
    if(category !== "All" && b.category !== category) return false;
    if(budget !== "Any Budget"){
      const bMin = parseFloat(b.budget.replace(/[^0-9]/g,""));
      if(budget==="Under $1,000" && bMin >= 1000) return false;
      if(budget==="$1,000–$5,000" && (bMin < 1000||bMin>=5000)) return false;
      if(budget==="$5,000+" && bMin < 5000) return false;
    }
    return true;
  });

  const active = filtered.filter(b=>b.status==="active");
  const open   = filtered.filter(b=>b.status==="open");

  const CAT_COLORS = {
    "Food & Bev":"#FF6600", "Automotive":"#00C2FF", "Health & Fitness":"#00D97E",
    "Finance":"#7B2FFF", "Apparel":"#FF4D00", "Retail":"#FFB800",
    "Real Estate":"#8A94B4"
  };

  if(view){
    const m = MARKETS.find(m=>m.id===view.market);
    return (
      <div>
        <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <button onClick={()=>setView(null)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:6,padding:0,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>← Local Brands</button>
            <div style={{display:"flex",alignItems:"center",gap:6,background:`${view.color}18`,border:`1px solid ${view.color}33`,borderRadius:8,padding:"4px 10px"}}>
              <Ic n="pin" size={11} color={view.color} sw={1.5}/>
              <span style={{fontSize:10,fontWeight:700,color:view.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{m?.city}, {m?.state}</span>
            </div>
          </div>
        </div>
        <div style={{padding:"16px 16px 100px"}}>
          {/* Brand hero */}
          <div style={{background:`linear-gradient(135deg,${view.color}18,rgba(255,255,255,0.02))`,border:`1px solid ${view.color}35`,borderRadius:16,padding:20,marginBottom:20,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${view.color},transparent)`}}/>
            <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
              <div style={{width:56,height:56,borderRadius:14,background:view.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{view.logo}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:20,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{view.name}</div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginTop:4}}>
                  <div style={{background:`${CAT_COLORS[view.category]||"#888"}18`,border:`1px solid ${CAT_COLORS[view.category]||"#888"}30`,borderRadius:5,padding:"2px 8px"}}>
                    <span style={{fontSize:9,fontWeight:800,color:CAT_COLORS[view.category]||"#888",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>{view.category}</span>
                  </div>
                  {view.verified && (
                    <div style={{background:"rgba(0,217,126,0.12)",border:"1px solid rgba(0,217,126,0.25)",borderRadius:5,padding:"2px 8px",display:"flex",alignItems:"center",gap:4}}>
                      <Ic n="check" size={8} color="#00D97E" sw={2.5}/>
                      <span style={{fontSize:9,fontWeight:800,color:"#00D97E",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8}}>VERIFIED</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <p style={{fontSize:12,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.6,marginBottom:16}}>{view.desc}</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
              {[
                {l:"Budget Range",v:view.budget,icon:"dollar",c:C.gold},
                {l:"Active Athletes",v:view.athletes,icon:"user",c:C.cyan},
                {l:"Partnership",v:view.status==="active"?"Active":"Open",icon:"star",c:view.status==="active"?C.green:C.orange},
              ].map(s=>(
                <div key={s.l} style={{background:"rgba(0,0,0,0.3)",borderRadius:9,padding:"10px 8px",textAlign:"center"}}>
                  <div style={{display:"flex",justifyContent:"center",marginBottom:4}}><Ic n={s.icon} size={13} color={s.c} sw={1.5}/></div>
                  <div style={{fontSize:12,fontWeight:900,color:s.c,fontFamily:"'Barlow Condensed',sans-serif",lineHeight:1.2}}>{s.v}</div>
                  <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2}}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sports fit */}
          <div style={{marginBottom:18}}>
            <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Best Athlete Fit</div>
            <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
              {view.sports.map(sp=>(
                <div key={sp} style={{background:`${view.color}14`,border:`1px solid ${view.color}30`,borderRadius:8,padding:"6px 12px",fontSize:11,fontWeight:700,color:view.color,fontFamily:"'Barlow Condensed',sans-serif"}}>{sp}</div>
              ))}
            </div>
          </div>

          {/* Contact / reach out */}
          <div style={{marginBottom:18}}>
            <div style={{fontSize:11,fontWeight:700,color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Partnership Contact</div>
            <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <Ic n="mail" size={16} color={C.mid} sw={1.5}/>
                <span style={{fontSize:12,color:"#FFF",fontFamily:"'Barlow',sans-serif"}}>{view.contact}</span>
              </div>
              <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>
                Mention you found them on Sync. Reference the athlete's profile and estimated audience reach when reaching out.
              </div>
            </div>
          </div>

          {/* Location context */}
          <div style={{background:`linear-gradient(135deg,${currentMarket?.color||"#9E1B32"}12,rgba(255,255,255,0.02))`,border:`1px solid ${currentMarket?.color||"#9E1B32"}25`,borderRadius:12,padding:"14px 16px",marginBottom:18}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <Ic n="pin" size={14} color={currentMarket?.color||C.orange} sw={1.5}/>
              <span style={{fontSize:12,fontWeight:700,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>Local to {m?.city}, {m?.state}</span>
            </div>
            <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>
              This brand operates in the {m?.school} market and is actively looking for athlete partners from that program.
            </div>
          </div>

          {/* CTA */}
          <button style={{width:"100%",background:`linear-gradient(135deg,${view.color},${view.color}99)`,border:"none",borderRadius:12,padding:"14px 0",fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <Ic n="mail" size={15} color="white" sw={2}/> Reach Out to {view.name.split(" ")[0]}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{padding:"16px 16px 0",background:"rgba(7,9,15,0.97)",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}><Bolt size={28}/><Wordmark h={17}/></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:"rgba(0,217,126,0.1)",border:"1px solid rgba(0,217,126,0.25)",borderRadius:8,padding:"5px 12px",display:"flex",alignItems:"center",gap:6}}>
              <Ic n="pin" size={11} color={C.green} sw={2}/>
              <span style={{fontSize:10,fontWeight:800,color:C.green,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>LOCAL</span>
            </div>
            <ProfileAvatar/>
          </div>
        </div>
        <div style={{fontSize:22,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.5,marginBottom:4}}>LOCAL BRANDS</div>
        <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginBottom:12}}>Discover brand partnership opportunities near your athletes</div>
        {/* Market selector */}
        <div style={{display:"flex",gap:7,marginBottom:10,overflowX:"auto",scrollbarWidth:"none"}}>
          {MARKETS.map(m=>(
            <button key={m.id} onClick={()=>setMarket(m.id)} style={{background:market===m.id?`${m.color}25`:"rgba(255,255,255,0.04)",border:`1px solid ${market===m.id?m.color+"55":"rgba(255,255,255,0.08)"}`,borderRadius:20,padding:"5px 13px",fontSize:10,fontWeight:700,color:market===m.id?m.color:C.sub,fontFamily:"'Barlow Condensed',sans-serif",cursor:"pointer",whiteSpace:"nowrap",letterSpacing:.5,flexShrink:0,display:"flex",alignItems:"center",gap:5}}>
              <Ic n="pin" size={9} color={market===m.id?m.color:C.sub} sw={1.5}/>{m.city}
            </button>
          ))}
        </div>
        {/* Category filter */}
        <div style={{display:"flex",gap:6,paddingBottom:12,overflowX:"auto",scrollbarWidth:"none"}}>
          {CATEGORIES.map(cat=>(
            <button key={cat} onClick={()=>setCategory(cat)} style={{background:category===cat?"rgba(123,47,255,0.18)":"rgba(255,255,255,0.03)",border:`1px solid ${category===cat?"rgba(123,47,255,0.4)":"rgba(255,255,255,0.06)"}`,borderRadius:20,padding:"4px 11px",fontSize:9,fontWeight:700,color:category===cat?"#A78BFF":C.sub,fontFamily:"'Barlow Condensed',sans-serif",cursor:"pointer",whiteSpace:"nowrap",letterSpacing:.8,textTransform:"uppercase",flexShrink:0}}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{padding:"14px 14px 100px"}}>
        {/* Market context card */}
        <div style={{background:`linear-gradient(135deg,${currentMarket?.color||"#9E1B32"}18,rgba(255,255,255,0.02))`,border:`1px solid ${currentMarket?.color||"#9E1B32"}30`,borderRadius:14,padding:"14px 16px",marginBottom:18,display:"flex",alignItems:"center",gap:12,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${currentMarket?.color||"#9E1B32"},transparent)`}}/>
          <div style={{width:44,height:44,borderRadius:10,background:currentMarket?.color||"#9E1B32",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <Ic n="map" size={20} color="white" sw={1.5}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:15,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{currentMarket?.city}, {currentMarket?.state}</div>
            <div style={{fontSize:11,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>{currentMarket?.school}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:18,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{filtered.length}</div>
            <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.6}}>Local Brands</div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:20}}>
          {[
            {l:"Active Partners",v:active.length,c:C.green,i:"star"},
            {l:"Open to Deals",v:open.length,c:C.orange,i:"zap"},
            {l:"Verified",v:filtered.filter(b=>b.verified).length,c:C.cyan,i:"shield"},
          ].map(s=>(
            <div key={s.l} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"11px 8px",textAlign:"center"}}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:4}}><Ic n={s.i} size={13} color={s.c} sw={1.5}/></div>
              <div style={{fontSize:18,fontWeight:900,color:s.c,fontFamily:"'Barlow Condensed',sans-serif"}}>{s.v}</div>
              <div style={{fontSize:8,color:C.sub,fontFamily:"'Barlow',sans-serif",textTransform:"uppercase",letterSpacing:.5,marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Active partners first */}
        {active.length > 0 && (
          <div style={{marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <div style={{width:3,height:18,background:C.green,borderRadius:2}}/>
              <span style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Active Partners</span>
              <div style={{background:"rgba(0,217,126,0.12)",border:"1px solid rgba(0,217,126,0.25)",borderRadius:10,padding:"2px 8px",fontSize:9,fontWeight:800,color:C.green,fontFamily:"'Barlow Condensed',sans-serif"}}>Already working with athletes</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {active.map(brand=>(
                <div key={brand.id} onClick={()=>setView(brand)} style={{background:C.surface,border:"1px solid rgba(0,217,126,0.15)",borderRadius:14,padding:"14px 16px",cursor:"pointer",position:"relative",overflow:"hidden",transition:"all .15s"}}>
                  <div style={{position:"absolute",top:0,left:0,bottom:0,width:3,background:"linear-gradient(180deg,#00D97E,#00D97E44)"}}/>
                  <div style={{display:"flex",alignItems:"center",gap:12,paddingLeft:8}}>
                    <div style={{width:44,height:44,borderRadius:11,background:brand.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{brand.logo}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:2}}>
                        <span style={{fontSize:14,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.name}</span>
                        {brand.verified && <Ic n="shield" size={11} color={C.green} sw={1.5}/>}
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <div style={{background:`${CAT_COLORS[brand.category]||"#888"}18`,border:`1px solid ${CAT_COLORS[brand.category]||"#888"}25`,borderRadius:4,padding:"1px 7px"}}>
                          <span style={{fontSize:9,fontWeight:700,color:CAT_COLORS[brand.category]||"#888",fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.category}</span>
                        </div>
                        <span style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{brand.athletes} athlete{brand.athletes!==1?"s":""} active</span>
                      </div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontSize:11,fontWeight:700,color:C.gold,fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.budget}</div>
                      <div style={{fontSize:9,color:C.sub,fontFamily:"'Barlow',sans-serif",marginTop:2}}>per deal</div>
                      <Ic n="chevron-r" size={13} color={C.sub} sw={1.5}/>
                    </div>
                  </div>
                  <div style={{marginTop:10,paddingLeft:8}}>
                    <div style={{fontSize:11,color:C.mid,fontFamily:"'Barlow',sans-serif",lineHeight:1.5}}>{brand.desc}</div>
                  </div>
                  <div style={{marginTop:10,paddingLeft:8,display:"flex",gap:6,flexWrap:"wrap"}}>
                    {brand.sports.map(sp=>(
                      <span key={sp} style={{fontSize:9,color:brand.color,background:`${brand.color}12`,border:`1px solid ${brand.color}25`,borderRadius:4,padding:"2px 7px",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700}}>{sp}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Open to deals */}
        {open.length > 0 && (
          <div style={{marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <div style={{width:3,height:18,background:C.orange,borderRadius:2}}/>
              <span style={{fontSize:14,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:.8,textTransform:"uppercase"}}>Open to Deals</span>
              <div style={{background:"rgba(255,77,0,0.12)",border:"1px solid rgba(255,77,0,0.25)",borderRadius:10,padding:"2px 8px",fontSize:9,fontWeight:800,color:C.orange,fontFamily:"'Barlow Condensed',sans-serif"}}>No active deals yet</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {open.map(brand=>(
                <div key={brand.id} onClick={()=>setView(brand)} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px",cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,bottom:0,width:3,background:"linear-gradient(180deg,#FF4D0088,#FF4D0022)"}}/>
                  <div style={{display:"flex",alignItems:"center",gap:12,paddingLeft:8}}>
                    <div style={{width:40,height:40,borderRadius:10,background:brand.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",flexShrink:0}}>{brand.logo}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:2}}>
                        <span style={{fontSize:13,fontWeight:800,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif"}}>{brand.name}</span>
                        {brand.verified&&<Ic n="shield" size={10} color={C.cyan} sw={1.5}/>}
                      </div>
                      <div style={{fontSize:10,color:C.sub,fontFamily:"'Barlow',sans-serif"}}>{brand.category} · {brand.budget}</div>
                    </div>
                    <Ic n="chevron-r" size={13} color={C.sub} sw={1.5}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* List your brand CTA */}
        <div style={{background:"linear-gradient(135deg,rgba(123,47,255,0.1),rgba(255,77,0,0.07))",border:"1px solid rgba(123,47,255,0.2)",borderRadius:14,padding:"18px 16px",textAlign:"center"}}>
          <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><Bolt size={32}/></div>
          <div style={{fontSize:16,fontWeight:900,color:"#FFF",fontFamily:"'Barlow Condensed',sans-serif",marginBottom:6}}>Is your business missing?</div>
          <div style={{fontSize:12,color:C.sub,fontFamily:"'Barlow',sans-serif",lineHeight:1.5,marginBottom:14}}>Local brands can create a free profile on Sync and get discovered by agents looking for athlete partners in your area.</div>
          <div style={{background:"linear-gradient(135deg,#7B2FFF,#FF4D00)",borderRadius:10,padding:"11px 22px",fontSize:12,fontWeight:800,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer",display:"inline-block"}}>List Your Brand Free →</div>
        </div>
      </div>
    </div>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  // screen: "onboarding" → "app"
  const [screen,setScreen]=useState("onboarding");
  const [obStep,setObStep]=useState(0);          // onboarding step 0-3
  const [obData,setObData]=useState({ email:"", password:"", role:null, athletes:[], listName:"" });
  const [nav,setNav]=useState("feed");
  const [role,setRole]=useState("fan");
  const [profileOpen,setProfileOpen]=useState(false);
  const [showConnect,setShowConnect]=useState(false);  // post-onboarding social connect

  // Called from Welcome screen CTA — hand off to platform
  const handleOnboardComplete = () => {
    const r = obData.role||"fan";
    const navMap={fan:"feed",brand:"brands",agent:"local",school:"local"};
    setRole(r); _role=r;
    setNav(navMap[r]||"feed");
    setScreen("app");
    // Show connect prompt for all roles except agent/school (optional for them, shown anyway)
    setTimeout(()=>setShowConnect(true), 600);
  };

  // Keep module refs in sync
  _setProfileOpen = setProfileOpen;
  _setShowConnect  = setShowConnect;
  _role = role;

  return (
    <div style={{maxWidth:480,margin:"0 auto",minHeight:"100vh",background:C.bg,fontFamily:"'Barlow',sans-serif",animation:"appFadeIn .35s ease both"}}>
      {/* styles via index.css */}

      {/* ── ONBOARDING ── */}
      {screen==="onboarding" && (
        <div>
          {obStep>0&&obStep<3&&(
            <div style={{position:"sticky",top:0,zIndex:20,paddingTop:14,background:C.bg}}>
              <ProgressBar step={obStep}/>
            </div>
          )}
          {obStep===0&&<Splash onNext={()=>setObStep(1)}/>}
          {obStep===1&&<AccountScreen onNext={()=>setObStep(2)} data={obData} setData={setObData}/>}
          {obStep===2&&<FirstValueScreen onNext={()=>setObStep(3)} data={obData} setData={setObData}/>}
          {obStep===3&&<Welcome data={obData} onEnter={handleOnboardComplete}/>}
        </div>
      )}

      {/* ── PLATFORM ── */}
      {screen==="app" && (
        <div>
          {/* Demo mode banner — always visible once in platform */}
          <DemoBanner/>

          {nav==="feed"       && <FeedPage/>}
          {nav==="highlights" && <HighlightsPage/>}
          {nav==="search"     && <SearchPage/>}
          {nav==="brands"     && <BrandsPage/>}
          {nav==="local"      && <LocalBrandsPage/>}
          {profileOpen        && <ProfileSheet onClose={()=>setProfileOpen(false)}/>}

          {/* Post-onboarding social connect prompt */}
          {showConnect && (
            <ConnectSocialsPrompt
              role={role}
              onDismiss={()=>setShowConnect(false)}
              onConnect={()=>setShowConnect(false)}
            />
          )}

          <DemoHeader nav={nav} setNav={setNav}/>
        </div>
      )}
    </div>
  );
}
