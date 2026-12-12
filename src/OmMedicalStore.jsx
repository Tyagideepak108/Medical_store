import React, { useState, useMemo, useEffect } from "react";
import { Phone, MessageCircle, MapPin, Clock, Search, ShieldCheck, Snowflake, BadgeCheck, IndianRupee, Cross, Syringe, HeartPulse, Bone, Baby, Navigation, Camera, Store, Pill, X, CheckCircle2, Send, Stethoscope, Store as Shop } from "lucide-react";

const NUM = "919450061294";
const MAPS = "https://www.google.co.in/maps/place/Om+medical+store+ratapur+chauraha+amawa+road+raebareli/@26.2446583,81.2420697,17z/data=!4m6!3m5!1s0x399ba100624db553:0x2dc4d558e4c72b7c!8m2!3d26.2446583!4d81.2420697!16s%2Fg%2F11yp0_z7j0?authuser=0&hl=en&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";
const EMBED = "https://maps.google.com/maps?q=26.2446583,81.2420697&z=17&output=embed";
const wa = (t) => `https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;

const T = {
  open: ["Open Now", "अभी खुला है"], closed: ["Closed Now", "अभी बंद है"], hours: ["8:00 AM – 10:00 PM", "सुबह 8:00 – रात 10:00"],
  home: ["Home", "होम"], meds: ["Medicines", "दवाइयाँ"], items: ["Medical Items", "मेडिकल सामान"], visit: ["Visit Store", "स्टोर पर आएँ"], wa: ["WhatsApp", "व्हाट्सएप"],
  h1: ["Genuine medicines & complete healthcare essentials at Ratapur Chauraha, Raebareli", "रतापुर चौराहा, रायबरेली पर असली दवाइयाँ और स्वास्थ्य का पूरा सामान"],
  sub: ["Check if your medicine is in stock before you travel. Call, send your parchi on WhatsApp, or walk in.", "घर से निकलने से पहले जांचें कि दवाई स्टोर पर है या नहीं। कॉल करें, पर्ची व्हाट्सएप करें या सीधे आएँ।"],
  chk: ["Check Medicine Availability", "दवाई उपलब्धता जांचें"],
  ph: ["Search medicine, salt or symptom (Dolo, Fever, Sugar, BP)", "दवाई, सॉल्ट या लक्षण खोजें (Dolo, Fever, Sugar, BP)"],
  show: ["Show results", "नतीजे देखें"], found: ["found", "मिले"],
  call: ["Call Store", "स्टोर को कॉल करें"], parchi: ["WhatsApp Parchi / Stock Check", "व्हाट्सएप पर पर्ची / स्टॉक पूछें"], dir: ["Get Directions", "रास्ता देखें"],
  quick: ["Store Quick Info", "स्टोर की जानकारी"], cold: ["Cold Storage", "कोल्ड स्टोरेज"], lic: ["Licensed Pharmacy", "लाइसेंस प्राप्त फार्मेसी"],
  land: ["Ratapur Chauraha, Amawa Road, Raebareli", "रतापुर चौराहा, अमावां रोड, रायबरेली"],
  in: ["In Stock at Store", "स्टोर पर उपलब्ध"], ord: ["Available on Order (Same Day)", "ऑर्डर पर उपलब्ध (उसी दिन)"], rx: ["Rx Required", "पर्ची ज़रूरी"], otc: ["OTC", "बिना पर्ची"],
  res: ["Confirm / Reserve on WhatsApp", "व्हाट्सएप पर पूछें / रिज़र्व करें"],
  dirT: ["Medicine Availability Directory", "दवाई उपलब्धता सूची"], dirS: ["Tap any medicine to confirm stock on WhatsApp. Stock changes daily, so please confirm before you come.", "किसी भी दवाई पर टैप करके व्हाट्सएप पर स्टॉक पूछें। स्टॉक रोज़ बदलता है, इसलिए आने से पहले पूछ लें।"],
  nf: ["Ye dawai online list mein abhi updated nahi hai — par store par uplabdh ho sakti hai!", "यह दवाई ऑनलाइन सूची में अभी अपडेट नहीं है — पर स्टोर पर उपलब्ध हो सकती है!"],
  nfB: ["Ask stock for", "स्टॉक पूछें:"],
  more: ["Beyond Medicines: What You Get at the Store", "दवाई के अलावा स्टोर पर क्या मिलता है"], avail: ["Available at Store", "स्टोर पर उपलब्ध"], ask: ["Ask on WhatsApp", "व्हाट्सएप पर पूछें"],
  eqT: ["Quick Stock & Prescription Enquiry", "स्टॉक और पर्ची की पूछताछ"], eqS: ["Fill this in and we will reply on WhatsApp. You can attach your doctor's parchi photo in the chat.", "यह भरें, हम व्हाट्सएप पर जवाब देंगे। डॉक्टर की पर्ची की फोटो आप चैट में भेज सकते हैं।"],
  nm: ["Your name", "आपका नाम"], req: ["Medicine name(s) / requirement", "दवाई का नाम / ज़रूरत"], when: ["When will you visit?", "कब आएँगे?"],
  send: ["Send Enquiry on WhatsApp", "व्हाट्सएप पर पूछताछ भेजें"], needReq: ["Please enter the medicine or requirement.", "कृपया दवाई या ज़रूरत लिखें।"], sent: ["WhatsApp opened. Attach your parchi photo in the chat if you have one.", "व्हाट्सएप खुल गया। पर्ची की फोटो हो तो चैट में भेज दें।"],
  vT: ["Visit Om Medical Store", "ओम मेडिकल स्टोर पर आएँ"], gal: ["Our Store Gallery", "हमारे स्टोर की झलक"], openMaps: ["Open in Google Maps", "गूगल मैप्स में खोलें"], addr: ["Address", "पता"], timing: ["Opening Hours (Daily)", "खुलने का समय (रोज़)"],
  callNow: ["Call Now", "कॉल करें"],
  disc: ["Schedule H/H1 prescription medicines are dispensed only against a valid doctor's prescription at the store counter.", "शेड्यूल H/H1 दवाइयाँ केवल डॉक्टर की वैध पर्ची पर स्टोर काउंटर से ही दी जाती हैं।"],
};
const CATS = [["all", ["All", "सभी"]], ["fever", ["Fever & Pain", "बुखार व दर्द"]], ["bp", ["BP & Heart", "बीपी व हृदय"]], ["diab", ["Diabetes & Thyroid", "शुगर व थायराइड"]], ["stomach", ["Stomach & Acidity", "पेट व एसिडिटी"]], ["anti", ["Antibiotics & Allergy", "एंटीबायोटिक व एलर्जी"]], ["daily", ["Daily / OTC", "रोज़मर्रा / OTC"]]];
const KW = { fever: "fever bukhar pain dard cold body ache headache sardi", bp: "bp blood pressure heart cholesterol", diab: "sugar diabetes thyroid madhumeh", stomach: "acidity gas stomach loose motion dehydration pet", anti: "antibiotic infection allergy cold cough asthma", daily: "vitamin calcium weakness daily" };
const M = (name, pack, salt, mfr, c, rx, stock) => ({ name, pack, salt, mfr, c, rx, stock });
const MEDS = [
  M("Dolo 650", "Strip of 15 Tablets", "Paracetamol 650mg", "Micro Labs", "fever", 0, 1),
  M("Combiflam", "Strip of 20 Tablets", "Ibuprofen 400mg + Paracetamol 325mg", "Sanofi India", "fever", 0, 1),
  M("Volini Gel", "Tube of 30 g", "Diclofenac + Menthol + Methyl Salicylate", "Sun Pharma", "fever", 0, 1),
  M("Telma 40", "Strip of 15 Tablets", "Telmisartan 40mg", "Glenmark", "bp", 1, 1),
  M("Atorva 10", "Strip of 15 Tablets", "Atorvastatin 10mg", "Zydus Lifesciences", "bp", 1, 0),
  M("Glycomet-GP 1", "Strip of 15 Tablets", "Glimepiride 1mg + Metformin 500mg SR", "USV Pvt Ltd", "diab", 1, 1),
  M("Thyronorm 50mcg", "Bottle of 120 Tablets", "Thyroxine Sodium 50mcg", "Abbott India", "diab", 1, 1),
  M("Pan-D", "Strip of 15 Capsules", "Pantoprazole 40mg + Domperidone 30mg SR", "Alkem Laboratories", "stomach", 1, 1),
  M("Digene Syrup", "Bottle of 200 ml", "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone", "Abbott India", "stomach", 0, 1),
  M("Electral ORS", "Sachet of 21.8 g", "Oral Rehydration Salts (WHO formula)", "FDC Ltd", "stomach", 0, 1),
  M("Azithral 500", "Strip of 5 Tablets", "Azithromycin 500mg", "Alembic Pharma", "anti", 1, 1),
  M("Augmentin 625 Duo", "Strip of 10 Tablets", "Amoxicillin 500mg + Clavulanic Acid 125mg", "GSK", "anti", 1, 0),
  M("Allegra 120", "Strip of 10 Tablets", "Fexofenadine 120mg", "Sanofi India", "anti", 0, 1),
  M("Montair-LC", "Strip of 10 Tablets", "Montelukast 10mg + Levocetirizine 5mg", "Cipla", "anti", 1, 1),
  M("Shelcal 500", "Strip of 15 Tablets", "Calcium 500mg + Vitamin D3 250IU", "Torrent Pharma", "daily", 0, 1),
];
const SHOW = [
  { id: "s", l: ["Surgical & First-Aid", "सर्जिकल व फर्स्ट-एड"], I: Syringe, it: ["Syringes", "IV / Drip Sets", "Cannula", "Cotton", "Bandages", "Surgical Tape", "Antiseptics", "Gloves", "Masks"] },
  { id: "d", l: ["Medical Devices", "मेडिकल उपकरण"], I: HeartPulse, it: ["Digital BP Monitor", "Glucometer & Sugar Strips", "Digital Thermometer", "Pulse Oximeter", "Nebulizer", "Hot Water Bag"] },
  { id: "o", l: ["Ortho & Support", "ऑर्थो व सपोर्ट"], I: Bone, it: ["Knee Cap", "Back / Waist Belt", "Cervical Collar", "Crepe Bandage", "Ankle Support"] },
  { id: "b", l: ["Baby, Mother & Daily Care", "बेबी, मदर व डेली केयर"], I: Baby, it: ["Infant Formula / Baby Food", "Diapers", "Sanitary Pads", "ORS", "Protein Supplements", "Skin & Fungal Care"] },
];
const VISIT = [["Within 30 mins", "30 मिनट में"], ["Today Evening", "आज शाम"], ["Just Checking Stock", "बस स्टॉक देख रहा हूँ"]];

const card = "rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200";
const btn = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300";
const inp = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-100";
const Sec = ({ id, bg = "", children }) => <section id={id} className={`scroll-mt-28 py-12 sm:py-16 ${bg}`}><div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div></section>;
const H = ({ t, s }) => <div className="mb-7"><h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{t}</h2>{s && <p className="mt-2 max-w-2xl text-base text-slate-600 sm:text-lg">{s}</p>}</div>;

export default function OmMedicalStore() {
  const [lang, setLang] = useState("en");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [tab, setTab] = useState("s");
  const [now, setNow] = useState(Date.now());
  const [f, setF] = useState({ name: "", req: "", when: 0 });
  const [err, setErr] = useState(false);
  const [sent, setSent] = useState(false);
  const L = lang === "en" ? 0 : 1;
  const t = (k) => T[k][L];
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(i); }, []);
  const ist = new Date(now + 5.5 * 3600e3);
  const mins = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  const isOpen = mins >= 480 && mins < 1320;
  const go = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return MEDS.filter((m) => (cat === "all" || m.c === cat) && (!s || `${m.name} ${m.salt} ${m.mfr} ${KW[m.c]}`.toLowerCase().includes(s)));
  }, [q, cat]);
  const sc = SHOW.find((x) => x.id === tab);

  const submit = (e) => {
    e.preventDefault();
    if (!f.req.trim()) return setErr(true);
    setErr(false);
    const msg = `Namaste Om Medical Store,\n${f.name.trim() ? `Mera naam: ${f.name.trim()}\n` : ""}Mujhe yeh chahiye: ${f.req.trim()}\nMain aane wala hoon: ${VISIT[f.when][0]}\n\n(Doctor ki parchi ki photo main is chat mein bhej raha/rahi hoon.)`;
    window.open(wa(msg), "_blank", "noopener");
    setSent(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-24 text-base text-slate-900 antialiased md:pb-0" style={{ fontFamily: "system-ui, 'Segoe UI', 'Noto Sans Devanagari', Roboto, sans-serif", scrollBehavior: "smooth" }}>
      {/* Top strip */}
      <div className="bg-slate-900 text-sm text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-1 px-4 py-2 sm:px-6">
          <span className="inline-flex items-center gap-2 font-semibold"><span className={`h-2.5 w-2.5 rounded-full ${isOpen ? "animate-pulse bg-green-500" : "bg-slate-400"}`} />{isOpen ? t("open") : t("closed")} · {t("hours")}</span>
          <span className="hidden items-center gap-1.5 md:inline-flex"><MapPin size={14} />{t("land")}</span>
          <a href="tel:+919450061294" className="inline-flex items-center gap-1.5 font-semibold hover:text-teal-300"><Phone size={14} />+91 94500 61294</a>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <button onClick={() => go("home")} className="flex min-w-0 items-center gap-2 text-left" aria-label="Om Medical Store">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-600 text-white"><Cross size={22} strokeWidth={2.5} /></span>
            <span className="truncate text-lg font-extrabold">Om Medical Store</span>
          </button>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {[["home", "home"], ["meds", "medicines"], ["items", "items"], ["visit", "visit"]].map(([k, id]) => <button key={id} onClick={() => go(id)} className="rounded-lg px-3 py-2 font-medium text-slate-700 transition-all duration-200 hover:bg-teal-50 hover:text-teal-700">{t(k)}</button>)}
          </nav>
          <div className="flex items-center gap-2">
            <div role="group" aria-label="Language" className="flex overflow-hidden rounded-xl border-2 border-teal-600 text-sm font-bold">
              <button onClick={() => setLang("en")} aria-pressed={lang === "en"} className={`px-3 py-2 transition-all duration-200 ${lang === "en" ? "bg-teal-600 text-white" : "text-teal-700"}`}>EN</button>
              <button onClick={() => setLang("hi")} aria-pressed={lang === "hi"} className={`px-3 py-2 transition-all duration-200 ${lang === "hi" ? "bg-teal-600 text-white" : "text-teal-700"}`}>हिंदी</button>
            </div>
            <a href={wa("Namaste Om Medical Store!")} target="_blank" rel="noreferrer" className={`${btn} hidden bg-green-600 !py-2 text-white hover:bg-green-700 sm:inline-flex`}><MessageCircle size={18} />{t("wa")}</a>
          </div>
        </div>
        <nav className="-mt-1 flex gap-2 overflow-x-auto px-4 pb-2 md:hidden" aria-label="Sections">
          {[["home", "home"], ["meds", "medicines"], ["items", "items"], ["visit", "visit"]].map(([k, id]) => <button key={id} onClick={() => go(id)} className="shrink-0 rounded-full bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700">{t(k)}</button>)}
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="scroll-mt-28 bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{t("h1")}</h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600">{t("sub")}</p>
            <div className="mt-6">
              <label htmlFor="srch" className="mb-2 block text-lg font-bold text-teal-700">{t("chk")}</label>
              <div className="flex items-center gap-2 rounded-2xl border-2 border-teal-600 bg-white p-2 shadow-md focus-within:ring-4 focus-within:ring-teal-200">
                <Search className="ml-2 shrink-0 text-teal-600" />
                <input id="srch" value={q} onChange={(e) => { setQ(e.target.value); setCat("all"); }} onKeyDown={(e) => e.key === "Enter" && go("medicines")} placeholder={t("ph")} className="min-w-0 flex-1 bg-transparent px-1 py-2 text-base outline-none" />
                {q && <button aria-label="Clear" onClick={() => setQ("")} className="p-2 text-slate-500"><X size={18} /></button>}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                {["Dolo", "Paracetamol", "Fever", "Sugar", "BP"].map((x) => <button key={x} onClick={() => { setQ(x); setCat("all"); go("medicines"); }} className="rounded-full border border-teal-200 bg-white px-3 py-1.5 font-medium text-teal-700 transition-all duration-200 hover:bg-teal-50">{x}</button>)}
                {q.trim() && <button onClick={() => go("medicines")} className="font-bold text-teal-700 underline">{list.length} {t("found")} · {t("show")}</button>}
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <a href="tel:+919450061294" className={`${btn} bg-teal-600 text-white hover:bg-teal-700`}><Phone size={18} />{t("call")}</a>
              <a href={wa("Namaste Om Medical Store, main parchi bhej raha/rahi hoon. Kya yeh dawaiyan store par available hain?")} target="_blank" rel="noreferrer" className={`${btn} bg-green-600 text-white hover:bg-green-700`}><MessageCircle size={18} />{t("parchi")}</a>
              <a href={MAPS} target="_blank" rel="noreferrer" className={`${btn} border-2 border-teal-600 bg-white text-teal-700 hover:bg-teal-50`}><Navigation size={18} />{t("dir")}</a>
            </div>
          </div>
          <aside className={`${card} p-5 shadow-xl lg:col-span-2`}>
            <p className="text-lg font-extrabold">{t("quick")}</p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3"><Clock className="mt-0.5 shrink-0 text-teal-600" size={20} /><span><b>{t("timing")}</b><br />{t("hours")}</span></li>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-teal-600" size={20} /><span>{t("land")}</span></li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1.5 text-sm font-bold text-teal-800"><Snowflake size={16} />{t("cold")}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1.5 text-sm font-bold text-teal-800"><ShieldCheck size={16} />{t("lic")}</span>
            </div>
          </aside>
        </div>
      </section>

      {/* Trust */}
      <Sec id="trust">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[[BadgeCheck, ["100% Genuine & Verified Stock", "100% असली और जांचा हुआ स्टॉक"], ["Bought only from authorised distributors.", "केवल अधिकृत वितरकों से खरीदा गया।"]],
            [Snowflake, ["Cold Storage Available", "कोल्ड स्टोरेज उपलब्ध"], ["Insulin, vaccines & injections kept at the right temperature.", "इंसुलिन, वैक्सीन और इंजेक्शन सही तापमान पर।"]],
            [ShieldCheck, ["Licensed Medical Store", "लाइसेंस प्राप्त मेडिकल स्टोर"], ["DL No: UP/RBL/XXXX (owner to update)", "DL No: UP/RBL/XXXX (मालिक अपडेट करें)"]],
            [IndianRupee, ["Honest Pricing & Regular Discounts", "सही दाम और नियमित छूट"], ["Fair MRP-based rates with store discounts.", "MRP पर सही दाम और स्टोर छूट।"]]].map(([I, h, d]) => (
            <div key={h[0]} className={`${card} p-5 hover:-translate-y-1 hover:shadow-lg`}>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-50 text-teal-600"><I size={24} /></span>
              <p className="mt-3 text-lg font-bold">{h[L]}</p><p className="mt-1 text-sm text-slate-600">{d[L]}</p>
            </div>
          ))}
        </div>
      </Sec>

      {/* Directory */}
      <Sec id="medicines" bg="bg-teal-50">
        <H t={t("dirT")} s={t("dirS")} />
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATS.map(([k, l]) => <button key={k} onClick={() => setCat(k)} aria-pressed={cat === k} className={`shrink-0 rounded-full border-2 px-4 py-2 font-semibold transition-all duration-200 ${cat === k ? "border-teal-600 bg-teal-600 text-white" : "border-slate-200 bg-white hover:border-teal-400"}`}>{l[L]}</button>)}
        </div>
        {list.length === 0 ? (
          <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-6 text-center sm:p-10">
            <Store className="mx-auto text-amber-600" size={44} />
            <p className="mx-auto mt-3 max-w-xl text-lg font-bold text-slate-900">{t("nf")}</p>
            <a href={wa(`Namaste Om Medical Store, kya "${q.trim()}" abhi store par available hai? Main Ratapur Chauraha store se lene aana chahta hoon.`)} target="_blank" rel="noreferrer" className={`${btn} mt-5 max-w-full bg-green-600 text-white hover:bg-green-700`}><MessageCircle size={20} /><span className="truncate">{t("nfB")} “{q.trim()}”</span></a>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((m) => (
              <article key={m.name} className={`${card} flex flex-col p-5 hover:-translate-y-1 hover:shadow-lg`}>
                <div className="flex flex-wrap items-center gap-2">
                  {m.rx ? <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">{t("rx")}</span> : <span className="rounded-full bg-teal-600 px-3 py-1 text-xs font-bold text-white">{t("otc")}</span>}
                  {m.stock ? <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700"><CheckCircle2 size={14} />{t("in")}</span> : <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">{t("ord")}</span>}
                </div>
                <h3 className="mt-3 text-xl font-bold">{m.name}</h3>
                <p className="text-sm text-slate-600">{m.pack}</p>
                <p className="mt-2 flex-1 break-words text-sm text-slate-700">{m.salt} • {m.mfr}</p>
                <a href={wa(`Namaste Om Medical Store, kya ${m.name} abhi store par available hai? Main Ratapur Chauraha store se lene aana chahta hoon.`)} target="_blank" rel="noreferrer" className={`${btn} mt-4 w-full bg-green-600 text-sm text-white hover:bg-green-700`}><MessageCircle size={18} />{t("res")}</a>
              </article>
            ))}
          </div>
        )}
      </Sec>

      {/* Showcase */}
      <Sec id="items">
        <H t={t("more")} />
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
          {SHOW.map((s) => <button key={s.id} role="tab" aria-selected={tab === s.id} onClick={() => setTab(s.id)} className={`inline-flex shrink-0 items-center gap-2 rounded-xl border-2 px-4 py-3 font-semibold transition-all duration-200 ${tab === s.id ? "border-teal-600 bg-teal-600 text-white" : "border-slate-200 bg-white hover:border-teal-400"}`}><s.I size={20} />{s.l[L]}</button>)}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sc.it.map((n) => (
            <div key={n} className={`${card} flex items-center justify-between gap-3 p-4 hover:shadow-md`}>
              <div className="min-w-0"><p className="font-bold">{n}</p><p className="text-sm font-semibold text-green-700">{t("avail")}</p></div>
              <a href={wa(`Namaste Om Medical Store, kya ${n} store par available hai? Rate bhi bata dijiye.`)} target="_blank" rel="noreferrer" className="shrink-0 rounded-xl border-2 border-green-600 px-3 py-2 text-sm font-bold text-green-700 transition-all duration-200 hover:bg-green-600 hover:text-white">{t("ask")}</a>
            </div>
          ))}
        </div>
      </Sec>

      {/* Enquiry */}
      <Sec id="enquiry" bg="bg-teal-50">
        <div className="mx-auto max-w-2xl">
          <H t={t("eqT")} s={t("eqS")} />
          <form onSubmit={submit} noValidate className={`${card} space-y-4 p-5 sm:p-7`}>
            <label className="block"><span className="font-semibold">{t("nm")}</span><input className={inp} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
            <label className="block"><span className="font-semibold">{t("req")}</span><textarea rows={3} className={inp} value={f.req} onChange={(e) => { setF({ ...f, req: e.target.value }); setErr(false); setSent(false); }} placeholder="Dolo 650, Telma 40 ..." />{err && <span role="alert" className="mt-1 block text-sm font-medium text-amber-700">{t("needReq")}</span>}</label>
            <fieldset><legend className="font-semibold">{t("when")}</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">{VISIT.map((v, i) => <button type="button" key={v[0]} aria-pressed={f.when === i} onClick={() => setF({ ...f, when: i })} className={`rounded-xl border-2 px-3 py-3 font-semibold transition-all duration-200 ${f.when === i ? "border-teal-600 bg-teal-600 text-white" : "border-slate-200 bg-white hover:border-teal-400"}`}>{v[L]}</button>)}</div>
            </fieldset>
            <button className={`${btn} w-full bg-green-600 text-white hover:bg-green-700`}><Send size={18} />{t("send")}</button>
            {sent && <p className="flex items-start gap-2 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-800"><CheckCircle2 size={18} className="mt-0.5 shrink-0" />{t("sent")}</p>}
          </form>
        </div>
      </Sec>

      {/* Visit */}
      <Sec id="visit">
        <H t={t("vT")} />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className={`${card} space-y-4 p-5 sm:p-7`}>
            <div className="flex gap-3"><MapPin className="mt-1 shrink-0 text-teal-600" /><div><p className="font-bold">{t("addr")}</p><p className="break-words text-slate-700">Ratapur Chauraha, Amawa Road, Raebareli, Uttar Pradesh</p></div></div>
            <div className="flex gap-3"><Clock className="mt-1 shrink-0 text-teal-600" /><div><p className="font-bold">{t("timing")}</p><p className="text-slate-700">{t("hours")}</p></div></div>
            <div className="flex gap-3"><Phone className="mt-1 shrink-0 text-teal-600" /><div><p className="font-bold">Phone / WhatsApp</p><a href="tel:+919450061294" className="text-lg font-bold text-teal-700">+91 94500 61294</a></div></div>
            <a href={MAPS} target="_blank" rel="noreferrer" className={`${btn} w-full bg-teal-600 text-white hover:bg-teal-700`}><Navigation size={18} />{t("openMaps")}</a>
          </div>
          <div className="min-h-[300px] overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
            <iframe title="Om Medical Store location" src={EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[300px] w-full border-0" />
          </div>
        </div>
        <h3 className="mb-3 mt-10 text-xl font-extrabold">{t("gal")}</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {[[Shop, "Shop Front Board"], [Pill, "Medicine Counter"], [Snowflake, "Cold Storage"]].map(([I, l]) => (
            <div key={l} className="grid aspect-video place-items-center rounded-2xl border-2 border-dashed border-teal-300 bg-teal-50 p-4 text-center">
              <div><I className="mx-auto text-teal-500" size={36} /><p className="mt-2 flex items-center justify-center gap-1.5 text-sm font-semibold text-teal-800"><Camera size={14} />Add real photo: {l}</p></div>
            </div>
          ))}
        </div>
      </Sec>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          <div><p className="flex items-center gap-2 text-xl font-extrabold text-white"><Cross className="text-teal-400" />Om Medical Store</p><p className="mt-3 text-sm">Ratapur Chauraha, Amawa Road, Raebareli, Uttar Pradesh</p><p className="mt-1 text-sm">DL No: UP/RBL/XXXX</p></div>
          <div><p className="font-bold text-white">{t("visit")}</p><ul className="mt-2 space-y-1 text-sm">{[["home", "home"], ["meds", "medicines"], ["items", "items"], ["visit", "visit"]].map(([k, id]) => <li key={id}><button onClick={() => go(id)} className="py-1 hover:text-teal-300">{t(k)}</button></li>)}</ul></div>
          <div><p className="font-bold text-white">{t("timing")}</p><p className="mt-2 text-sm">{t("hours")}</p><a href="tel:+919450061294" className="mt-1 block text-sm hover:text-teal-300">+91 94500 61294</a></div>
        </div>
        <p className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-400">{t("disc")} © {ist.getUTCFullYear()} Om Medical Store, Raebareli.</p>
      </footer>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-slate-200 bg-white/95 p-2 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur md:hidden" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
        <a href="tel:+919450061294" className={`${btn} flex-col gap-0.5 bg-teal-600 !py-2 text-sm text-white`}><Phone size={20} />{t("callNow")}</a>
        <a href={wa("Namaste Om Medical Store!")} target="_blank" rel="noreferrer" className={`${btn} flex-col gap-0.5 bg-green-600 !py-2 text-sm text-white`}><MessageCircle size={20} />{t("wa")}</a>
        <a href={MAPS} target="_blank" rel="noreferrer" className={`${btn} flex-col gap-0.5 border-2 border-teal-600 bg-white !py-2 text-sm text-teal-700`}><Navigation size={20} />{t("dir")}</a>
      </div>
    </div>
  );
}
