import { useState } from "react";

/* ---------- Data ---------- */

const NAV_LINKS = [
  { id: "home", label: "ഹോം" },
  { id: "about", label: "പരിചയം" },
  { id: "honours", label: "ആദരവ്" },
  { id: "children", label: "ബാലസേവാ രത്നം" },
  { id: "work", label: "സേവനങ്ങൾ" },
  { id: "recognition", label: "പുരസ്കാരങ്ങൾ" },
  { id: "press", label: "വാർത്തകൾ" },
  { id: "contact", label: "ബന്ധപ്പെടുക" },
];

const STATS = [
  { value: "10+", label: "വർഷത്തെ നിസ്വാർത്ഥ സേവനം" },
  { value: "250+", label: "കുട്ടികൾക്ക് പഠനോപകരണങ്ങൾ" },
  { value: "300+", label: "വീടുകളിൽ ഭക്ഷണ കിറ്റുകൾ" },
  { value: "100+", label: "പേർക്ക് വസ്ത്രങ്ങൾ" },
];

const CHILDREN = [
  {
    name: "അമീഷ മെഹ്റിൻ",
    english: "Ameesha Mehrin Kabeer",
    photo: "/images/ameesha.jpg",
    initials: "AM",
  },
  {
    name: "അൽമാസ് മെഹ്ജബിൻ",
    english: "Almas Mehjabin Kabeer",
    photo: "/images/almas.jpg",
    initials: "AM",
  },
  {
    name: "മുഹമ്മദ് ആശ്മിൽ മിറാഷ്",
    english: "Muhammed Ashmil Mirash Kabeer",
    photo: "/images/ashmil.jpg",
    initials: "MA",
  },
];

const WORKS = [
  { icon: "🎒", title: "പഠനോപകരണങ്ങൾ", desc: "250-ലധികം കുട്ടികൾക്ക് ബാഗ്, കുട, നോട്ട്ബുക്ക്, ഇൻസ്ട്രുമെന്റ് ബോക്സ്, ടിഫിൻ ബോക്സ്, വാട്ടർ ബോട്ടിൽ, പേന-പെൻസിൽ." },
  { icon: "🏠", title: "വീടിനായി ഭൂമി", desc: "നിർധനരായ കുടുംബങ്ങൾക്ക് വീട് വയ്ക്കാൻ സ്ഥലം കണ്ടെത്തി നൽകി." },
  { icon: "🍱", title: "ഭക്ഷണ കിറ്റുകൾ", desc: "300-ലധികം വീടുകളിൽ ഭക്ഷണ കിറ്റുകൾ എത്തിച്ചു." },
  { icon: "🩺", title: "രോഗികൾക്ക് സഹായം", desc: "മരുന്ന്, വീൽചെയറുകൾ, ഊന്നുവടികൾ എന്നിവ നൽകി." },
  { icon: "🛠️", title: "തൊഴിലുപകരണങ്ങൾ", desc: "തയ്യൽ മെഷീൻ, വെൽഡിങ് മെഷീൻ, ഫ്രിഡ്ജ്, കട്ടിലുകൾ എന്നിവ വിതരണം ചെയ്തു." },
  { icon: "👕", title: "വസ്ത്ര വിതരണം", desc: "100-ലധികം പേർക്ക് വസ്ത്രങ്ങൾ നൽകി." },
  { icon: "📱", title: "വയോജന സഹായം", desc: "ആരുമില്ലാത്ത വൃദ്ധയ്ക്ക് മൊബൈൽ ഫോൺ നൽകി." },
  { icon: "🎓", title: "വിദ്യാഭ്യാസ സഹായം", desc: "പ്ലസ് ടു വരെ 3 കുട്ടികളുടെ പഠനം വാൻ ഫീസ് ഉൾപ്പെടെ ഏറ്റെടുത്തു." },
  { icon: "🛖", title: "വീടുകളുടെ പുനർനിർമ്മാണം", desc: "ചോർന്നൊലിക്കുന്ന വീടുകൾക്ക് പുതിയ മേൽക്കൂര നിർമ്മിച്ചു നൽകി." },
  { icon: "🕋", title: "ഉംറ & ആരാധനാലയങ്ങൾ", desc: "സൗദി അറേബ്യയിൽ ഉംറയ്ക്ക് 2 പേരെ അയച്ചു; ആരാധനാലയ നിർമ്മാണത്തിനും സഹായം." },
  { icon: "🏫", title: "സ്ഥാപനങ്ങൾക്ക് സഹായം", desc: "അനാഥ മക്കൾ പഠിക്കുന്ന സ്ഥാപനങ്ങൾക്ക് എല്ലാ മാസവും നല്ലൊരു തുക." },
  { icon: "🚻", title: "ശുചിത്വ സൗകര്യങ്ങൾ", desc: "നിരവധി പേർക്ക് ടോയ്‌ലറ്റുകൾ നിർമ്മിച്ചു നൽകി." },
];

const AWARDS = [
  { title: "ഡോക്ടറേറ്റ് (ഹോണററി)", org: "United American University, പോണ്ടിച്ചേരി — Doctor of Social Work", year: "2026" },
  { title: "കാരുണ്യ ദീപം പുരസ്കാരം", org: "പെരുമ്പാവൂർ എംഎൽഎ മനോജ് മുത്തേടൻ നൽകിയത്", year: "2026" },
  { title: "ഭാരത് സേവക് സമാജ് ദേശീയ പുരസ്കാരം", org: "കേന്ദ്ര ഗവൺമെന്റിന് കീഴിൽ, ന്യൂ ഡൽഹി", year: "" },
  { title: "APJ അബ്ദുൽ കലാം സ്റ്റേറ്റ് അവാർഡ്", org: "സംസ്ഥാന പുരസ്കാരം", year: "" },
  { title: "ഡോ. അംബേദ്കർ പുരസ്കാരം", org: "സാമൂഹിക സേവനത്തിനുള്ള അംഗീകാരം", year: "" },
  { title: "കണ്ഠൻ കുമാരൻ പുരസ്കാരം", org: "കാവാരിക്കുളം", year: "" },
  { title: "കർമ്മ ശ്രേഷ്ഠ പുരസ്കാരം", org: "SK ഗ്ലോബൽ കലാ സാഹിത്യ അക്കാദമി", year: "" },
  { title: "സ്നേഹ ദീപം പുരസ്കാരം", org: "ഗുരുകുലം സ്റ്റഡി സർക്കിൾ, എറണാകുളം", year: "" },
  { title: "ഓൾ കേരള മാപ്പിള സംഗീത അക്കാദമി പുരസ്കാരം", org: "കോഴിക്കോട്", year: "" },
];

const PRESS = [
  {
    paper: "മലയാള മനോരമ",
    date: "11 മേയ് 2026",
    headline: "കൈത്താങ്ങായി പേര് വെളിപ്പെടുത്താത്ത ജീവകാരുണ്യ പ്രവർത്തകൻ",
  },
  {
    paper: "കലാകൗമുദി",
    date: "11 മേയ് 2026",
    headline: "കൈത്താങ്ങായി പേര് വെളിപ്പെടുത്താത്ത ജീവകാരുണ്യ പ്രവർത്തകൻ",
  },
];

/* ---------- Helpers ---------- */

function Photo({
  src,
  alt,
  initials,
  className = "",
}: {
  src: string;
  alt: string;
  initials: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#0b1f3a] to-[#1e3a6e] font-display text-5xl font-bold text-[#f5d37a] ${className}`}
        role="img"
        aria-label={alt}
      >
        {initials}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b8860b]">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold text-[#0b1f3a] sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-3">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#c9a227]" />
        <span className="text-[#c9a227]">✦</span>
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#c9a227]" />
      </div>
      {subtitle && <p className="mt-5 font-ml leading-relaxed text-slate-600">{subtitle}</p>}
    </div>
  );
}

/* ---------- Sections ---------- */

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#c9a227]/20 bg-[#0b1f3a]/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#home" className="flex items-center gap-3">
          <span className="gold-border flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-bold text-[#0b1f3a]">
            KR
          </span>
          <span className="leading-tight">
            <span className="font-display block text-base font-semibold">Dr Kabeer Rahman</span>
            <span className="block text-[11px] tracking-wide text-[#f5d37a]">Perumbavoor</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="font-ml text-sm text-slate-200 transition hover:text-[#f5d37a]">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-[#c9a227]/40 px-3 py-2 text-[#f5d37a] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-[#c9a227]/20 bg-[#0b1f3a] px-5 pb-4 lg:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="font-ml block border-b border-white/5 py-3 text-slate-100"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#0b1f3a] via-[#12305a] to-[#0b1f3a] pt-28 text-white"
    >
      {/* decorative glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#c9a227]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-2 lg:pb-28">
        <div className="fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c9a227]/40 bg-[#c9a227]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#f5d37a]">
            ✦ Honorary Doctorate · Social Work
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            <span className="block">Dr Kabeer Rahman</span>
            <span className="gold-text mt-2 block">Perumbavoor</span>
          </h1>
          <p className="font-ml mt-6 max-w-xl text-lg leading-relaxed text-slate-200">
            പേരോ പ്രചാരണമോ ആഗ്രഹിക്കാതെ, ഒരു പതിറ്റാണ്ടിലധികമായി നിർധനരുടെ കൈത്താങ്ങായി മാറിയ പെരുമ്പാവൂർ അല്ലപ്ര സ്വദേശി.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#about"
              className="gold-border rounded-full px-7 py-3 font-semibold text-[#0b1f3a] shadow-lg shadow-black/30 transition hover:scale-105"
            >
              കൂടുതൽ അറിയാം
            </a>
            <a
              href="#honours"
              className="rounded-full border border-white/30 px-7 py-3 font-semibold text-white transition hover:border-[#f5d37a] hover:text-[#f5d37a]"
            >
              ആദരവുകൾ കാണുക
            </a>
          </div>
        </div>

        <div className="fade-up-delay relative mx-auto w-full max-w-md">
          <div className="gold-border rounded-[2rem] p-1.5 shadow-2xl shadow-black/40">
            <div className="overflow-hidden rounded-[1.7rem] bg-[#0b1f3a]">
              <Photo
                src="/images/kabeer.jpg"
                alt="Dr Kabeer Rahman"
                initials="KR"
                className="aspect-[3/4] w-full"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white px-5 py-3 text-[#0b1f3a] shadow-xl sm:-left-8">
            <p className="font-display text-2xl font-bold">Doctor of Social Work</p>
            <p className="font-ml text-xs text-slate-500">United American University · 2026</p>
          </div>
        </div>
      </div>

      {/* stats bar */}
      <div className="relative border-t border-[#c9a227]/20 bg-[#0b1f3a]/80">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.value} className="text-center">
              <p className="gold-text font-display text-4xl font-extrabold">{s.value}</p>
              <p className="font-ml mt-1 text-sm text-slate-300">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-[#fbf9f4] py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading eyebrow="പരിചയം" title="മറഞ്ഞുനിന്ന് താങ്ങായ മനുഷ്യൻ" />

        <div className="grid items-start gap-12 lg:grid-cols-5">
          <div className="font-ml space-y-5 text-lg leading-relaxed text-slate-700 lg:col-span-3">
            <p>
              പെരുമ്പാവൂർ അല്ലപ്ര സ്വദേശിയായ <strong className="text-[#0b1f3a]">കബീർ റഹ്മാൻ</strong> (P.A. Kabeer) നിസ്വാർത്ഥമായ
              ജീവകാരുണ്യ പ്രവർത്തനങ്ങളിലൂടെ നൂറുകണക്കിന് നിർധനർക്ക് കൈത്താങ്ങായി മാറിയ വ്യക്തിയാണ്. യാതൊരു പ്രതിഫലവും
              പ്രതീക്ഷിക്കാതെ, ഫോട്ടോയോ വീഡിയോയോ എടുത്ത് പ്രചാരണം നടത്താതെ, സ്വന്തം പേരോ വിവരങ്ങളോ വെളിപ്പെടുത്താതെയാണ് അദ്ദേഹം
              ഈ സേവനങ്ങൾ ചെയ്യുന്നത്.
            </p>
            <p>
              ഇവയെല്ലാം സ്വന്തം വരുമാനത്തിൽ നിന്നാണ് നൽകുന്നത് എന്നതാണ് ഏറ്റവും വലിയ പ്രത്യേകത. ഒരാളിൽ നിന്നും ഒരു രൂപ പോലും
              വാങ്ങാതെയാണ് ഈ സഹായങ്ങൾ.
            </p>
            <blockquote className="border-l-4 border-[#c9a227] bg-white py-4 pl-6 pr-4 text-[#0b1f3a] shadow-sm">
              <p className="font-display text-xl italic">
                “പ്രശസ്തിക്കുവേണ്ടിയല്ല, മനുഷ്യസ്നേഹത്തിനുവേണ്ടി ചെയ്യുന്ന പ്രവർത്തനങ്ങളാണ് യഥാർത്ഥ മഹത്വം.”
              </p>
            </blockquote>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-display text-2xl font-bold text-[#0b1f3a]">ശ്രദ്ധ നേടിയ സംഭവങ്ങൾ</h3>
            {[
              {
                t: "സോളാർ ഷോപ്പ് ഉദ്ഘാടനം",
                d: "പാലക്കാട് ഒരു സോളാർ ഷോപ്പിന്റെ ഉദ്ഘാടനവും ആദ്യ വിൽപ്പനയും ഒരാൾ തന്നെ ഏറ്റുവാങ്ങിയ സംഭവം വാർത്തയായതോടെയാണ് ജനങ്ങൾ അദ്ദേഹത്തെ തിരിച്ചറിഞ്ഞത്.",
              },
              {
                t: "അബ്ദുൽ റഹീം മോചനം",
                d: "സൗദിയിൽ വധശിക്ഷയ്ക്ക് വിധിക്കപ്പെട്ട അബ്ദുൽ റഹീമിന്റെ മോചനത്തിനായി കേരളം കൈകോർത്തപ്പോൾ, ഈ കുടുംബം സ്വരുക്കൂട്ടിവെച്ച നാണയശേഖരവും കമ്മൽ വിറ്റ പണവും സംഭാവന ചെയ്തു.",
              },
              {
                t: "ദീർഘകാല സേവനം",
                d: "കഴിഞ്ഞ ഒരു പതിറ്റാണ്ടിലേറെയായി നിർധനരെ സഹായിച്ച് മുന്നോട്ട് പോകുന്ന യാത്ര.",
              },
            ].map((item) => (
              <div key={item.t} className="rounded-2xl border border-[#c9a227]/20 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h4 className="font-ml mb-2 text-lg font-semibold text-[#0b1f3a]">{item.t}</h4>
                <p className="font-ml text-sm leading-relaxed text-slate-600">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Honours() {
  return (
    <section id="honours" className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="ആദരവ്"
          title="ഹോണററി ഡോക്ടറേറ്റ് പുരസ്കാരം"
          subtitle="സോഷ്യൽ വർക്കർ എന്ന നിലയിലുള്ള നിസ്വാർത്ഥ സേവനങ്ങൾ പരിഗണിച്ച് United American University ബോർഡ് അംഗങ്ങളാണ് ഈ ആദരവ് തീരുമാനിച്ചത്."
        />

        <div className="grid items-center gap-10 rounded-[2rem] bg-gradient-to-br from-[#0b1f3a] to-[#12305a] p-8 text-white shadow-2xl sm:p-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-[#f5d37a]">Congratulations</p>
            <h3 className="font-display mt-3 text-3xl font-bold leading-snug sm:text-4xl">
              Honorary Doctorate Award
              <span className="gold-text block">Doctor of Social Work</span>
            </h3>
            <p className="font-ml mt-6 leading-relaxed text-slate-200">
              പി.എ. കബീർ (കബീർ റഹ്മാൻ) — നൂറുകണക്കിന് നിർധനർക്ക് യാതൊരു പ്രതിഫലവും പ്രതീക്ഷിക്കാതെ നൽകിയ സേവനങ്ങൾക്കുള്ള അംഗീകാരം.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wider text-[#f5d37a]">സംഘടന</p>
                <p className="font-ml mt-1 text-sm">HROCS Human Rights Organization Charitable Society International, New Delhi</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wider text-[#f5d37a]">സർവകലാശാല</p>
                <p className="font-ml mt-1 text-sm">United American University, Pondicherry</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wider text-[#f5d37a]">ചടങ്ങ്</p>
                <p className="font-ml mt-1 text-sm">Social Leaders & Visionaries Conclave 2026</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wider text-[#f5d37a]">തീയതി & സ്ഥലം</p>
                <p className="font-ml mt-1 text-sm">ഡിസംബർ 5, 2026 — പോണ്ടിച്ചേരി</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="gold-border mx-auto max-w-xs rounded-[2rem] p-1.5">
              <div className="overflow-hidden rounded-[1.7rem] bg-[#0b1f3a]">
                <Photo src="/images/kabeer-award.jpg" alt="Dr Kabeer Rahman" initials="KR" className="aspect-[3/4] w-full" />
              </div>
            </div>
            <p className="font-display mt-5 text-center text-lg font-semibold text-[#f5d37a]">P.A. Kabeer (Kabeer Rahman)</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Children() {
  return (
    <section id="children" className="bg-[#fbf9f4] py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="ബാലസേവാ രത്ന പുരസ്കാരം"
          title="മക്കളുടെ നന്മ"
          subtitle="കുഞ്ഞുനാൾ മുതൽ സ്വരുക്കൂട്ടിവെച്ച സമ്പാദ്യം ഒരു ജീവൻ രക്ഷിക്കാൻ നൽകിയ മൂന്ന് കുട്ടികൾ. അവരുടെ ത്യാഗത്തിന് United American University യുടെ ബാലസേവാ രത്ന പുരസ്കാരം."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {CHILDREN.map((c) => (
            <div
              key={c.english}
              className="group overflow-hidden rounded-3xl border border-[#c9a227]/25 bg-white text-center shadow-md transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative bg-gradient-to-b from-[#0b1f3a] to-[#1e3a6e] px-6 pb-6 pt-10">
                <div className="gold-border mx-auto h-40 w-40 rounded-full p-1.5 shadow-lg">
                  <Photo
                    src={c.photo}
                    alt={c.english}
                    initials={c.initials}
                    className="h-full w-full rounded-full bg-[#0b1f3a]"
                  />
                </div>
              </div>
              <div className="px-6 pb-8 pt-6">
                <span className="inline-block rounded-full bg-[#c9a227]/15 px-3 py-1 text-xs font-semibold text-[#8a6410]">
                  ബാലസേവാ രത്ന
                </span>
                <h3 className="font-ml mt-3 text-xl font-semibold text-[#0b1f3a]">{c.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{c.english}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border-l-4 border-[#c9a227] bg-white p-7 shadow-sm">
          <p className="font-ml text-center leading-relaxed text-slate-700">
            “ഒരു ജീവൻ നൽകാൻ ദൈവത്തിന് മാത്രമേ കഴിയൂ. എന്നാൽ കരുണയുള്ള ജനങ്ങൾ മനസ്സുവെച്ചാൽ ഒരു ജീവൻ രക്ഷിക്കാൻ സാധിക്കും.
            ഇന്ത്യ വിജയിക്കട്ടെ.”
          </p>
          <p className="font-ml mt-3 text-center text-sm text-[#8a6410]">— കുട്ടികൾ എഴുതിയ കത്തിൽ നിന്ന്</p>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="സേവനങ്ങൾ"
          title="കണക്കെടുക്കാനാവാത്ത കാരുണ്യം"
          subtitle="ഒരു പ്രചാരണവുമില്ലാതെ, ആരാരും അറിയാതെ ചെയ്തുവരുന്ന സേവനങ്ങളിൽ ചിലത്."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORKS.map((w) => (
            <div
              key={w.title}
              className="group rounded-2xl border border-slate-200 bg-[#fbf9f4] p-6 transition hover:border-[#c9a227]/50 hover:bg-white hover:shadow-lg"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b1f3a] to-[#1e3a6e] text-2xl shadow-md transition group-hover:scale-110">
                {w.icon}
              </div>
              <h3 className="font-ml text-lg font-semibold text-[#0b1f3a]">{w.title}</h3>
              <p className="font-ml mt-2 text-sm leading-relaxed text-slate-600">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Recognition() {
  return (
    <section id="recognition" className="bg-[#0b1f3a] py-24 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#f5d37a]">പുരസ്കാരങ്ങൾ</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            നിരവധി പുരസ്കാരങ്ങളുടെ <span className="gold-text">ജേതാവ്</span>
          </h2>
          <p className="font-ml mt-5 leading-relaxed text-slate-300">
            ഒരു പേന കൊടുത്താൽ ലോകം മുഴുവൻ അറിയിക്കുന്ന ഈ കാലത്ത്, പ്രശസ്തി തേടാത്ത ഒരാളുടെ സേവനത്തിനാണ് ഈ അംഗീകാരങ്ങൾ.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AWARDS.map((a) => (
            <div
              key={a.title}
              className="relative overflow-hidden rounded-2xl border border-[#c9a227]/25 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-[#c9a227]/70 hover:bg-white/10"
            >
              <span className="absolute right-4 top-4 text-2xl text-[#c9a227]/40">🏆</span>
              <h3 className="font-ml pr-10 text-lg font-semibold text-[#f5d37a]">{a.title}</h3>
              <p className="font-ml mt-2 text-sm text-slate-300">{a.org}</p>
              {a.year && (
                <span className="mt-4 inline-block rounded-full bg-[#c9a227]/20 px-3 py-0.5 text-xs font-semibold text-[#f5d37a]">
                  {a.year}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Press() {
  return (
    <section id="press" className="bg-[#fbf9f4] py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading eyebrow="വാർത്തകൾ" title="പത്രങ്ങളിൽ" />
        <div className="grid gap-6 md:grid-cols-2">
          {PRESS.map((p) => (
            <article
              key={p.paper}
              className="rounded-2xl border-t-4 border-[#c9a227] bg-white p-7 shadow-md transition hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-[#0b1f3a]">{p.paper}</span>
                <span className="text-sm text-slate-500">{p.date}</span>
              </div>
              <h3 className="font-ml mt-5 text-xl font-semibold leading-snug text-slate-800">{p.headline}</h3>
              <p className="font-ml mt-4 text-sm text-slate-600">
                ഹോണററി ഡോക്ടറേറ്റ് ലഭിച്ച കബീർ റഹ്മാൻ മുതൽ കാരുണ്യ ദീപം പുരസ്കാരം വരെ — നിശബ്ദമായി നന്മ ചെയ്യുന്ന ഒരാളുടെ കഥ.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading
          eyebrow="ബന്ധപ്പെടുക"
          title="സ്നേഹത്തോടെ"
          subtitle="ഈ കുടുംബത്തിന്റെ കഥ പങ്കുവെച്ചത് സൈക്കോളജിസ്റ്റ് റെജി ജോമി, പാലാ."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-gradient-to-br from-[#0b1f3a] to-[#1e3a6e] p-8 text-white shadow-xl">
            <p className="font-display text-2xl font-bold">Reji Jomy</p>
            <p className="font-ml mt-1 text-[#f5d37a]">സൈക്കോളജിസ്റ്റ് · പാലാ</p>
            <a href="tel:+918289894151" className="mt-6 inline-block text-lg font-semibold hover:text-[#f5d37a]">
              📞 +91 82898 94151
            </a>
          </div>
          <div className="rounded-2xl border border-[#c9a227]/30 bg-[#fbf9f4] p-8">
            <p className="font-display text-2xl font-bold text-[#0b1f3a]">Perumbavoor</p>
            <p className="font-ml mt-2 leading-relaxed text-slate-600">
              അല്ലപ്ര, പെരുമ്പാവൂർ, എറണാകുളം ജില്ല, കേരളം
            </p>
            <p className="font-ml mt-4 text-sm text-slate-500">
              ഈ വെബ്സൈറ്റ് കബീർ റഹ്മാന്റെ സേവനങ്ങൾ മനുഷ്യസ്നേഹത്തിന്റെ സന്ദേശമായി പങ്കുവെക്കാനുള്ളതാണ്.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#070f1f] py-10 text-center text-slate-400">
      <p className="font-display text-lg font-semibold text-[#f5d37a]">Dr Kabeer Rahman Perumbavoor</p>
      <p className="font-ml mt-2 text-sm">“പ്രശസ്തിക്കുവേണ്ടിയല്ല, മനുഷ്യസ്നേഹത്തിനുവേണ്ടി.”</p>
      <p className="mt-6 text-xs">© {new Date().getFullYear()} · All rights reserved</p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Honours />
        <Children />
        <Work />
        <Recognition />
        <Press />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
