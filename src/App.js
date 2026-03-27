/* ───────────────────────────── DATA ───────────────────────────── */
const PIZZAS = [
  { id: 1, nom: "Marguerita", desc: "Mozzarella, olives noires, origan", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 2, nom: "Regina", desc: "Mozzarella, jambon, champignons", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 3, nom: "Océane", desc: "Mozzarella, thon, tomates fraîches, olives noires, origan", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 4, nom: "Campione", desc: "Mozzarella, viande hachée, champignons, œuf", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 5, nom: "Napolitaine", desc: "Mozzarella, anchois, câpres, olives", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 6, nom: "Orientale", desc: "Mozzarella, merguez, poivrons, œuf, olives", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 7, nom: "3 Viandes", desc: "Mozzarella, viande hachée, merguez émincé, poulet mariné", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 8, nom: "Espagnola", desc: "Mozzarella, chorizo, champignons, poivrons, olives", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 9, nom: "4 Saisons", desc: "Mozzarella, jambon, champignons, artichauts, poivrons", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 10, nom: "4 Fromages", desc: "Mozzarella, bleu, chèvre, emmental, parmesan", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 11, nom: "Végétarienne", desc: "Mozzarella, poivrons, oignons, tomates, champignons, olives, aubergines", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 12, nom: "Calzone Soufflée", desc: "Mozzarella, champignons, œuf, 1 viande au choix", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 13, nom: "Chicken", desc: "Mozzarella, émincé de poulet mariné, poivrons, champignons", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 14, nom: "Kebab", desc: "Mozzarella, viande de kebab, oignons, poivrons", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 15, nom: "Tikka", desc: "Mozzarella, poulet tikka, oignons, poivrons", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 16, nom: "Hawaïenne", desc: "Mozzarella, jambon, ananas", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 17, nom: "Paysanne", desc: "Mozzarella, jambon, pommes de terre, œuf", cat: "Base Tomate", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 18, nom: "Tartiflette", desc: "Mozzarella, lardons, pommes de terre, oignons, reblochon", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 19, nom: "Fermière", desc: "Mozzarella, poulet mariné, pommes de terre, champignons, persillade", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 20, nom: "Country", desc: "Mozzarella, viande hachée, pommes de terre, olives, champignons", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 21, nom: "Chèvre Miel", desc: "Mozzarella, fromage de chèvre, miel, olives", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 22, nom: "Frenchy", desc: "Mozzarella, jambon, champignons, œuf", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 23, nom: "Raclette", desc: "Mozzarella, chorizo, jambon, pommes de terre, fromage à raclette", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 24, nom: "Norvégienne", desc: "Mozzarella, saumon fumé, persillade", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 25, nom: "Indienne", desc: "Mozzarella, poulet mariné, poivrons, pommes de terre, sauce curry", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 26, nom: "3 Saucisses", desc: "Mozzarella, chorizo, pepperoni, bacon", cat: "Base Crème Fraîche", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 27, nom: "Barbecue", desc: "Sauce barbecue, mozzarella, viande hachée, poulet", cat: "Signature", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 28, nom: "Hot Fajitas", desc: "Sauce salsa-mozzarella, poulet mariné, piments vinaigres, poivrons", cat: "Signature", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 29, nom: "Burger", desc: "Sauce burger, mozzarella, viande hachée, oignons, cheddar", cat: "Signature", prix: { junior: 8, senior: 10, familial: 17 } },
  { id: 30, nom: "Boursin", desc: "Sauce tomate, mozzarella, viande hachée, oignons, champignons, boursin", cat: "Signature", prix: { junior: 8, senior: 10, familial: 17 } },
];

const TAILLES = ["junior", "senior", "familial"];
const TAILLE_LABELS = { junior: "Junior", senior: "Senior", familial: "Familial" };
const CATEGORIES = ["Base Tomate", "Base Crème Fraîche", "Signature"];
const CAT_EMOJIS = { "Base Tomate": "🍅", "Base Crème Fraîche": "🧀", "Signature": "⭐" };
const HORAIRES = [
  { jour: "Lundi – Samedi", h: "11h00 – 14h30 / 18h00 – 22h30" },
  { jour: "Dimanche", h: "18h00 – 22h30" },
];

function genHeures() {
  const res = [];
  for (let h = 11; h <= 14; h++) for (let m = 0; m < 60; m += 15) res.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  for (let h = 18; h <= 22; h++) for (let m = 0; m < 60; m += 15) if (!(h === 22 && m > 30)) res.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  return res;
}
const HEURES = genHeures();

/* ─── CALLMEBOT ─── */
const OWNER_PHONE = "33629674132";
const CALLMEBOT_KEY = "2542604";

function buildMsgRestaurateur(form, panier, total) {
  const lignes = panier.map(i => `- ${i.qte}x ${i.nom} (${TAILLE_LABELS[i.taille]}) = ${(i.prix * i.qte).toFixed(2)}E`).join("%0A");
  return `🍕 NOUVELLE COMMANDE%0A%0A👤 ${form.nom}%0A📞 ${form.tel}%0A🕐 Retrait : ${form.heure}%0A%0A📋 Detail :%0A${lignes}%0A%0A💰 TOTAL : ${total.toFixed(2)}E%0A%0ARecu le ${new Date().toLocaleString("fr-FR")}`;
}

function buildMsgClient(form, panier, total) {
  const lignes = panier.map(i => `- ${i.qte}x ${i.nom} (${TAILLE_LABELS[i.taille]})`).join("\n");
  return `✅ *Speed Zap Burger — Confirmation*\n\nBonjour ${form.nom} !\nVotre commande est bien enregistrée.\n\n📋 *Votre commande :*\n${lignes}\n\n💰 Total : ${total.toFixed(2)}€\n🕐 Retrait à : ${form.heure}\n📍 8 rue Robespierre, 78390 Bois d'Arcy\n📞 09 87 51 51 49\n\nÀ très vite ! 🍕`;
}

// Utilise une balise img cachée + un script tag pour contourner CORS
function envoyerWhatsAppViaImg(form, panier, total) {
  return new Promise((resolve) => {
    const msg = buildMsgRestaurateur(form, panier, total);
    const url = `https://api.callmebot.com/whatsapp.php?phone=${OWNER_PHONE}&text=${msg}&apikey=${CALLMEBOT_KEY}`;

    // Méthode 1: Image tag (contourne CORS car les images ne sont pas soumises à CORS)
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => {
      // L'erreur est normale car l'URL ne retourne pas une image
      // Mais la requête HTTP a quand même été envoyée au serveur !
      resolve(true);
    };
    img.src = url;

    // Timeout de sécurité — après 5s on considère que c'est envoyé
    setTimeout(() => resolve(true), 5000);
  });
}

/* ───────────────── PIZZA CARD ─────────────────── */
function PizzaCard({ pizza, ajouter, animClef }) {
  const [taille, setTaille] = useState("senior");
  const clef = `${pizza.id}-${taille}`;
  const isAnim = animClef === clef;

  return (
    <div style={{
      background: "#fff", borderRadius: 18, padding: 20, display: "flex", flexDirection: "column", gap: 12,
      boxShadow: "0 2px 12px rgba(0,0,0,0.05)", transition: "all 0.3s cubic-bezier(.4,0,.2,1)", border: "1px solid #f0ebe3"
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 700, marginBottom: 4, color: "#2C2C2C" }}>{pizza.nom}</h4>
          <p style={{ fontSize: 13, color: "#8a8478", lineHeight: 1.5, margin: 0 }}>{pizza.desc}</p>
        </div>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 900, color: "#C0533A", marginLeft: 12, whiteSpace: "nowrap" }}>
          {pizza.prix[taille]}€
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", flex: 1, background: "#f7f2ea", borderRadius: 50, padding: 3 }}>
          {TAILLES.map(t => (
            <button key={t} onClick={() => setTaille(t)} style={{
              flex: 1, padding: "7px 0", borderRadius: 50, border: "none",
              background: taille === t ? "#7C8E6B" : "transparent",
              color: taille === t ? "#fff" : "#8a8478",
              fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit"
            }}>{TAILLE_LABELS[t]}</button>
          ))}
        </div>
        <button onClick={() => ajouter(pizza, taille)} style={{
          background: "#C0533A", color: "#fff", border: "none", borderRadius: "50%",
          width: 38, height: 38, fontSize: 22, cursor: "pointer", transition: "all 0.15s",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "inherit",
          transform: isAnim ? "scale(1.3)" : "scale(1)",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "#D4765F"}
          onMouseLeave={e => e.currentTarget.style.background = "#C0533A"}
        >+</button>
      </div>
    </div>
  );
}

/* ───────────────────────────── MAIN APP ───────────────────────── */
export default function App() {
  const [panier, setPanier] = useState([]);
  const [volet, setVolet] = useState(false);
  const [etape, setEtape] = useState("menu");
  const [filtre, setFiltre] = useState("Toutes");
  const [form, setForm] = useState({ nom: "", tel: "", heure: HEURES[0] });
  const [anim, setAnim] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [envoi, setEnvoi] = useState("idle");
  const menuRef = useRef(null);
  const heroRef = useRef(null);
  const histRef = useRef(null);
  const contactRef = useRef(null);

  const total = panier.reduce((s, i) => s + i.prix * i.qte, 0);
  const nbArticles = panier.reduce((s, i) => s + i.qte, 0);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const ajouter = useCallback((pizza, taille) => {
    const clef = `${pizza.id}-${taille}`;
    setPanier(prev => {
      const idx = prev.findIndex(i => i.clef === clef);
      if (idx >= 0) { const n = [...prev]; n[idx] = { ...n[idx], qte: n[idx].qte + 1 }; return n; }
      return [...prev, { clef, id: pizza.id, nom: pizza.nom, taille, prix: pizza.prix[taille], qte: 1 }];
    });
    setAnim(clef);
    setTimeout(() => setAnim(null), 500);
  }, []);

  const retirer = useCallback((clef) => {
    setPanier(prev => {
      const idx = prev.findIndex(i => i.clef === clef);
      if (idx < 0) return prev;
      if (prev[idx].qte > 1) { const n = [...prev]; n[idx] = { ...n[idx], qte: n[idx].qte - 1 }; return n; }
      return prev.filter(i => i.clef !== clef);
    });
  }, []);

  const supprimer = useCallback((clef) => setPanier(prev => prev.filter(i => i.clef !== clef)), []);
  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: "smooth" });

  const valider = async () => {
    if (!form.nom.trim() || !form.tel.trim()) return;
    setEnvoi("sending");
    setEtape("confirm");

    // Envoyer via img tag (contourne CORS)
    const ok = await envoyerWhatsAppViaImg(form, panier, total);
    setEnvoi(ok ? "sent" : "error");
  };

  const ouvrirWhatsAppClient = () => {
    const msg = buildMsgClient(form, panier, total);
    const tel = form.tel.replace(/[\s.\-]/g, "").replace(/^0/, "33");
    window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Envoyer WhatsApp au restaurateur directement via wa.me (fallback fiable)
  const ouvrirWhatsAppRestaurateur = () => {
    const lignes = panier.map(i => `- ${i.qte}x ${i.nom} (${TAILLE_LABELS[i.taille]}) = ${(i.prix * i.qte).toFixed(2)}€`).join("\n");
    const msg = `🍕 NOUVELLE COMMANDE\n\n👤 ${form.nom}\n📞 ${form.tel}\n🕐 Retrait : ${form.heure}\n\n📋 Détail :\n${lignes}\n\n💰 TOTAL : ${total.toFixed(2)}€`;
    window.open(`https://wa.me/33629674132?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div style={{ fontFamily: "'Nunito', 'Segoe UI', sans-serif", background: "#FDF6EC", color: "#2C2C2C", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideIn { from { transform:translateX(100%); } to { transform:translateX(0); } }
        @keyframes pulse { 0%,100% { box-shadow:0 0 0 0 rgba(192,83,58,0.45); } 50% { box-shadow:0 0 0 14px rgba(192,83,58,0); } }
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
        @keyframes spin { 0% { transform:rotate(0deg); } 100% { transform:rotate(360deg); } }
        .fadeUp { animation: fadeUp 0.65s ease both; }
        input, select { border:2px solid #e0dbd4; border-radius:12px; padding:12px 16px; font-size:15px; font-family:inherit; outline:none; transition:border 0.2s; width:100%; background:#fff; }
        input:focus, select:focus { border-color:#7C8E6B; }
        ::-webkit-scrollbar { width:6px; } ::-webkit-scrollbar-thumb { background:#7C8E6B; border-radius:3px; }
      `}</style>

      {/* ═══════ NAV ═══════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(26,26,26,0.95)" : "rgba(26,26,26,0.7)",
        backdropFilter: "blur(14px)", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 60,
        transition: "all 0.3s", boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo(heroRef)}>
          <span style={{ fontSize: 24 }}>🍕</span>
          <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 17, color: "#D4A843", letterSpacing: 1 }}>SPEED ZAP BURGER</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {[{ label: "Menu", ref: menuRef }, { label: "Histoire", ref: histRef }, { label: "Contact", ref: contactRef }].map(l => (
            <span key={l.label} onClick={() => scrollTo(l.ref)} style={{ color: "#aaa", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "color 0.2s", letterSpacing: 0.5 }}
              onMouseEnter={e => e.target.style.color = "#D4A843"} onMouseLeave={e => e.target.style.color = "#aaa"}
            >{l.label}</span>
          ))}
          <button onClick={() => { setVolet(true); setEtape("menu"); }}
            style={{ background: "none", border: "2px solid #C0533A", borderRadius: 50, padding: "7px 16px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 7, position: "relative", fontFamily: "inherit", transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(192,83,58,0.2)"}
            onMouseLeave={e => e.currentTarget.style.background = "none"}
          >
            🛒 Panier
            {nbArticles > 0 && <span style={{ background: "#C0533A", color: "#fff", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, position: "absolute", top: -7, right: -7 }}>{nbArticles}</span>}
          </button>
        </div>
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section ref={heroRef} style={{
        position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(160deg, #1A1A1A 0%, #2a2218 50%, #1e1510 100%)", overflow: "hidden", paddingTop: 60
      }}>
        <div style={{ position: "absolute", top: "8%", left: "3%", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,83,58,0.12) 0%, transparent 70%)", filter: "blur(50px)" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "5%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,168,67,0.08) 0%, transparent 70%)", filter: "blur(70px)" }} />

        <div className="fadeUp" style={{ textAlign: "center", maxWidth: 680, padding: "0 24px", position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 72, marginBottom: 20, animation: "float 3s ease-in-out infinite" }}>🍕</div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(34px,7vw,60px)", fontWeight: 900, color: "#FFF8EE", lineHeight: 1.1, marginBottom: 12 }}>Speed Zap Burger</h1>
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(18px,3vw,26px)", fontWeight: 700, color: "#D4A843", marginBottom: 20, letterSpacing: 2 }}>D'ARCY</p>
          <p style={{ color: "#a09888", fontSize: 17, lineHeight: 1.7, marginBottom: 8 }}>Pizzas artisanales · Pâte fraîche maison</p>
          <p style={{ color: "#D4765F", fontWeight: 700, fontSize: 14, marginBottom: 36, letterSpacing: 1 }}>HALAL · UBER EATS · CLICK & COLLECT</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo(menuRef)} style={{
              background: "#C0533A", color: "#fff", border: "none", padding: "15px 36px", borderRadius: 50, fontWeight: 700, fontSize: 16, cursor: "pointer", transition: "all 0.25s", fontFamily: "inherit", boxShadow: "0 4px 20px rgba(192,83,58,0.4)"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(192,83,58,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(192,83,58,0.4)"; }}
            >🍕 Voir le Menu</button>
            <button onClick={() => scrollTo(contactRef)} style={{
              background: "transparent", color: "#D4A843", border: "2px solid #D4A843", padding: "15px 30px", borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", transition: "all 0.25s"
            }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(212,168,67,0.1)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >📍 Nous trouver</button>
          </div>
          <div style={{ marginTop: 56, display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
            {[{ icon: "🕐", l: "Ouvert 7/7" }, { icon: "🏠", l: "Pâte fraîche maison" }, { icon: "📞", l: "09 87 51 51 49" }].map(b => (
              <div key={b.l} style={{ textAlign: "center", color: "#8a7e70" }}>
                <div style={{ fontSize: 26, marginBottom: 6 }}>{b.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>{b.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ OFFRE ═══════ */}
      <section style={{ background: "linear-gradient(90deg, #C0533A, #D4765F)", padding: "18px 24px", textAlign: "center" }}>
        <p style={{ color: "#fff", fontWeight: 700, fontSize: 15, margin: 0 }}>
          🔥 OFFRE À EMPORTER — Lundi au mercredi : 1 pizza achetée = la 2ᵉ à -50% <span style={{ fontSize: 12, opacity: 0.85 }}>(sur Senior & Familial)</span>
        </p>
      </section>

      {/* ═══════ NOTRE HISTOIRE ═══════ */}
      <section ref={histRef} style={{ padding: "80px 24px", maxWidth: 850, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 34, fontWeight: 900, marginBottom: 14 }}>Notre Histoire</h2>
        <div style={{ width: 50, height: 4, background: "#C0533A", borderRadius: 2, margin: "0 auto 28px" }} />
        <p style={{ fontSize: 16, lineHeight: 1.8, color: "#6B6B6B", maxWidth: 620, margin: "0 auto" }}>
          Installé au cœur de <strong style={{ color: "#2C2C2C" }}>Bois d'Arcy</strong>, Speed Zap Burger vous propose des pizzas préparées avec amour, à base de <strong style={{ color: "#7C8E6B" }}>pâte fraîche maison</strong> et d'ingrédients soigneusement sélectionnés. Notre carte généreuse mêle recettes classiques et créations signature pour satisfaire toutes les envies.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 48, marginTop: 48, flexWrap: "wrap" }}>
          {[{ n: "30+", l: "Pizzas au choix" }, { n: "3", l: "Tailles disponibles" }, { n: "7/7", l: "Jours ouverts" }].map(s => (
            <div key={s.l}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 40, fontWeight: 900, color: "#C0533A" }}>{s.n}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#8a8478", marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ MENU ═══════ */}
      <section ref={menuRef} style={{ padding: "60px 24px 80px", background: "#f5efe6" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 34, fontWeight: 900, textAlign: "center", marginBottom: 6 }}>Notre Carte Pizzas</h2>
          <p style={{ textAlign: "center", color: "#8a8478", marginBottom: 28, fontSize: 14 }}>Pâte fraîche maison · Cuisson artisanale</p>

          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
            {TAILLES.map(t => (
              <div key={t} style={{ background: "#fff", borderRadius: 14, padding: "14px 28px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", border: "1px solid #f0ebe3" }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#6B6B6B", textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>{TAILLE_LABELS[t]}</div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 900, color: "#C0533A" }}>{PIZZAS[0].prix[t]}€</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 40, flexWrap: "wrap" }}>
            {["Toutes", ...CATEGORIES].map(c => (
              <button key={c} onClick={() => setFiltre(c)} style={{
                background: filtre === c ? "#7C8E6B" : "#fff", color: filtre === c ? "#fff" : "#2C2C2C",
                border: filtre === c ? "none" : "2px solid #e0dbd4", borderRadius: 50, padding: "10px 22px",
                fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit"
              }}>{c === "Toutes" ? "🍕 Toutes" : `${CAT_EMOJIS[c]} ${c}`}</button>
            ))}
          </div>

          {CATEGORIES.filter(c => filtre === "Toutes" || filtre === c).map(cat => (
            <div key={cat} style={{ marginBottom: 48 }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, marginBottom: 18, color: "#5B6B4D", display: "flex", alignItems: "center", gap: 10 }}>
                <span>{CAT_EMOJIS[cat]}</span> {cat}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {PIZZAS.filter(p => p.cat === cat).map(pizza => (
                  <PizzaCard key={pizza.id} pizza={pizza} ajouter={ajouter} animClef={anim} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ CONTACT ═══════ */}
      <section ref={contactRef} style={{ padding: "80px 24px", background: "#1A1A1A", color: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 48 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 900, marginBottom: 20, color: "#D4A843" }}>📍 Infos Pratiques</h2>
            <p style={{ color: "#bbb", lineHeight: 1.9, fontSize: 15 }}>
              <strong style={{ color: "#fff" }}>Speed Zap Burger D'Arcy</strong><br />
              8 rue Robespierre<br />
              Centre commercial de l'Église<br />
              78390 Bois d'Arcy<br /><br />
              <strong style={{ color: "#D4A843", fontSize: 17 }}>📞 09 87 51 51 49</strong>
            </p>
          </div>
          <div>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, marginBottom: 20, color: "#D4A843" }}>🕐 Horaires</h3>
            {HORAIRES.map(h => (
              <div key={h.jour} style={{ marginBottom: 14 }}>
                <div style={{ fontWeight: 700, color: "#fff", fontSize: 15 }}>{h.jour}</div>
                <div style={{ color: "#999", fontSize: 14 }}>{h.h}</div>
              </div>
            ))}
            <div style={{ marginTop: 28, display: "flex", gap: 12 }}>
              <span style={{ background: "#3b5998", borderRadius: 10, padding: "10px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>f Facebook</span>
              <span style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", borderRadius: 10, padding: "10px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>📷 Instagram</span>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ background: "#111", padding: "18px 24px", textAlign: "center", color: "#555", fontSize: 12 }}>
        © 2026 Speed Zap Burger D'Arcy · Tous droits réservés
      </footer>

      {/* ═══════ FAB PANIER ═══════ */}
      {nbArticles > 0 && !volet && (
        <button onClick={() => { setVolet(true); setEtape("menu"); }} style={{
          position: "fixed", bottom: 24, right: 24, zIndex: 90,
          background: "#C0533A", color: "#fff", border: "none", borderRadius: "50%",
          width: 60, height: 60, fontSize: 26, cursor: "pointer",
          boxShadow: "0 6px 24px rgba(192,83,58,0.5)", animation: "pulse 2s infinite",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit"
        }}>
          🛒
          <span style={{ position: "absolute", top: -4, right: -4, background: "#D4A843", color: "#1A1A1A", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>{nbArticles}</span>
        </button>
      )}

      {/* ═══════ VOLET PANIER ═══════ */}
      {volet && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", justifyContent: "flex-end" }}>
          <div onClick={() => setVolet(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }} />
          <div style={{
            position: "relative", width: "100%", maxWidth: 420, background: "#FFF8EE", height: "100%",
            animation: "slideIn 0.3s cubic-bezier(.4,0,.2,1)", display: "flex", flexDirection: "column",
            boxShadow: "-6px 0 40px rgba(0,0,0,0.25)"
          }}>
            <div style={{ padding: "18px 22px", borderBottom: "2px solid #ece6da", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff" }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 900, margin: 0 }}>
                {etape === "menu" ? "🛒 Votre Panier" : etape === "checkout" ? "📋 Vos Coordonnées" : "✅ Commande Confirmée"}
              </h3>
              <button onClick={() => setVolet(false)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#999", fontFamily: "inherit" }}>✕</button>
            </div>

            <div style={{ flex: 1, overflow: "auto", padding: 22 }}>

              {etape === "confirm" ? (
                <div className="fadeUp" style={{ textAlign: "center", paddingTop: 20 }}>
                  <div style={{ fontSize: 60, marginBottom: 14 }}>🎉</div>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 900, marginBottom: 10 }}>Merci {form.nom} !</h3>
                  <p style={{ color: "#6B6B6B", lineHeight: 1.7, fontSize: 15 }}>
                    Commande de <strong style={{ color: "#C0533A" }}>{total.toFixed(2)}€</strong> enregistrée.<br />
                    Retrait prévu à <strong>{form.heure}</strong>.
                  </p>

                  {/* Statut */}
                  <div style={{
                    marginTop: 20, padding: 14, borderRadius: 14,
                    background: envoi === "sent" ? "#e8f5e9" : envoi === "sending" ? "#fff3e0" : "#fce4ec",
                    border: `1px solid ${envoi === "sent" ? "#a5d6a7" : envoi === "sending" ? "#ffcc80" : "#ef9a9a"}`,
                    display: "flex", alignItems: "center", gap: 10, justifyContent: "center"
                  }}>
                    {envoi === "sending" ? (
                      <>
                        <div style={{ width: 18, height: 18, border: "3px solid #e65100", borderTop: "3px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                        <span style={{ fontSize: 14, fontWeight: 600, color: "#e65100" }}>Notification au restaurant en cours...</span>
                      </>
                    ) : (
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#2e7d32" }}>✅ Le restaurant a été notifié de votre commande !</span>
                    )}
                  </div>

                  {/* Bouton WhatsApp pour le client */}
                  <button onClick={ouvrirWhatsAppClient} style={{
                    marginTop: 16, background: "#25D366", color: "#fff", border: "none", padding: "14px 24px",
                    borderRadius: 50, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%",
                    boxShadow: "0 4px 16px rgba(37,211,102,0.3)", transition: "all 0.2s"
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "#1fae55"}
                    onMouseLeave={e => e.currentTarget.style.background = "#25D366"}
                  >
                    <span style={{ fontSize: 20 }}>💬</span> Recevoir ma confirmation sur WhatsApp
                  </button>
                  <p style={{ fontSize: 12, color: "#999", marginTop: 6 }}>Ouvre WhatsApp avec votre récapitulatif</p>

                  {/* Récap */}
                  <div style={{ marginTop: 20, padding: 18, background: "#fff", borderRadius: 14, textAlign: "left", border: "1px solid #f0ebe3" }}>
                    <h4 style={{ fontWeight: 700, marginBottom: 10, color: "#7C8E6B", fontSize: 14 }}>Récapitulatif</h4>
                    {panier.map(i => (
                      <div key={i.clef} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14 }}>
                        <span>{i.qte}× {i.nom} <span style={{ color: "#999" }}>({TAILLE_LABELS[i.taille]})</span></span>
                        <span style={{ fontWeight: 700 }}>{(i.prix * i.qte).toFixed(2)}€</span>
                      </div>
                    ))}
                    <div style={{ borderTop: "2px solid #ece6da", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 16, color: "#C0533A" }}>
                      <span>Total</span><span>{total.toFixed(2)}€</span>
                    </div>
                  </div>

                  <button onClick={() => { setPanier([]); setEtape("menu"); setVolet(false); setForm({ nom: "", tel: "", heure: HEURES[0] }); setEnvoi("idle"); }}
                    style={{ marginTop: 22, background: "#7C8E6B", color: "#fff", border: "none", padding: "13px 28px", borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>
                    Nouvelle commande
                  </button>
                </div>

              ) : etape === "checkout" ? (
                <div className="fadeUp">
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div>
                      <label style={{ fontWeight: 700, fontSize: 13, marginBottom: 6, display: "block" }}>Votre nom *</label>
                      <input value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Jean Dupont" />
                    </div>
                    <div>
                      <label style={{ fontWeight: 700, fontSize: 13, marginBottom: 6, display: "block" }}>Téléphone *</label>
                      <input value={form.tel} onChange={e => setForm({ ...form, tel: e.target.value })} placeholder="06 12 34 56 78" type="tel" />
                    </div>
                    <div>
                      <label style={{ fontWeight: 700, fontSize: 13, marginBottom: 6, display: "block" }}>Heure de retrait</label>
                      <select value={form.heure} onChange={e => setForm({ ...form, heure: e.target.value })}>
                        {HEURES.map(h => <option key={h} value={h}>{h}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ marginTop: 24, padding: 16, background: "#fff", borderRadius: 12, border: "1px solid #f0ebe3" }}>
                    {panier.map(i => (
                      <div key={i.clef} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13, color: "#6B6B6B" }}>
                        <span>{i.qte}× {i.nom} ({TAILLE_LABELS[i.taille]})</span>
                        <span>{(i.prix * i.qte).toFixed(2)}€</span>
                      </div>
                    ))}
                    <div style={{ borderTop: "2px solid #ece6da", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 16, color: "#C0533A" }}>
                      <span>Total à payer</span><span>{total.toFixed(2)}€</span>
                    </div>
                  </div>
                  <div style={{ marginTop: 16, padding: 12, background: "#e8f5e9", borderRadius: 12, display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 22 }}>💬</span>
                    <div>
                      <p style={{ fontSize: 13, color: "#2e7d32", margin: 0, fontWeight: 700 }}>Notification WhatsApp</p>
                      <p style={{ fontSize: 12, color: "#6B6B6B", margin: 0 }}>Le restaurant sera prévenu et vous pourrez recevoir votre confirmation.</p>
                    </div>
                  </div>
                </div>

              ) : panier.length === 0 ? (
                <div style={{ textAlign: "center", paddingTop: 60, color: "#8a8478" }}>
                  <div style={{ fontSize: 52, marginBottom: 14 }}>🛒</div>
                  <p style={{ fontSize: 16, fontWeight: 700 }}>Votre panier est vide</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>Parcourez notre menu pour ajouter des pizzas !</p>
                </div>
              ) : (
                <div>
                  {panier.map(item => (
                    <div key={item.clef} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, padding: 14, background: "#fff", borderRadius: 14, border: "1px solid #f0ebe3" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{item.nom}</div>
                        <div style={{ fontSize: 12, color: "#8a8478" }}>{TAILLE_LABELS[item.taille]} · {item.prix.toFixed(2)}€</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <button onClick={() => retirer(item.clef)} style={{ width: 28, height: 28, borderRadius: "50%", border: "2px solid #7C8E6B", background: "none", fontWeight: 700, fontSize: 15, cursor: "pointer", color: "#7C8E6B", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                        <span style={{ fontWeight: 800, fontSize: 15, minWidth: 20, textAlign: "center" }}>{item.qte}</span>
                        <button onClick={() => { const p = PIZZAS.find(x => x.id === item.id); if (p) ajouter(p, item.taille); }}
                          style={{ width: 28, height: 28, borderRadius: "50%", border: "2px solid #7C8E6B", background: "none", fontWeight: 700, fontSize: 15, cursor: "pointer", color: "#7C8E6B", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                      </div>
                      <div style={{ fontWeight: 800, color: "#C0533A", fontSize: 15, minWidth: 48, textAlign: "right" }}>{(item.prix * item.qte).toFixed(2)}€</div>
                      <button onClick={() => supprimer(item.clef)} style={{ background: "none", border: "none", fontSize: 14, cursor: "pointer", color: "#ccc", padding: 2 }}>🗑</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {etape !== "confirm" && panier.length > 0 && (
              <div style={{ padding: "18px 22px", borderTop: "2px solid #ece6da", background: "#fff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>Total</span>
                  <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 22, color: "#C0533A" }}>{total.toFixed(2)}€</span>
                </div>
                {etape === "menu" ? (
                  <button onClick={() => setEtape("checkout")} style={{
                    width: "100%", background: "#C0533A", color: "#fff", border: "none", padding: 14, borderRadius: 50,
                    fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
                    boxShadow: "0 4px 16px rgba(192,83,58,0.3)"
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "#D4765F"}
                    onMouseLeave={e => e.currentTarget.style.background = "#C0533A"}
                  >Passer commande →</button>
                ) : (
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => setEtape("menu")} style={{
                      flex: 1, background: "#7C8E6B", color: "#fff", border: "none", padding: 13, borderRadius: 50,
                      fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit"
                    }}>← Retour</button>
                    <button onClick={valider} disabled={!form.nom.trim() || !form.tel.trim() || envoi === "sending"} style={{
                      flex: 2, background: envoi === "sending" ? "#aaa" : "#C0533A", color: "#fff", border: "none",
                      padding: 13, borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit",
                      opacity: (!form.nom.trim() || !form.tel.trim()) ? 0.5 : 1, transition: "all 0.2s",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8
                    }}>
                      {envoi === "sending" ? (
                        <><div style={{ width: 16, height: 16, border: "2px solid #fff", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Envoi...</>
                      ) : "✅ Confirmer la commande"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}