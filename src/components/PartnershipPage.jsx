import "../styles/partnership.css";
import { ArrowUpRight, ArrowDown, Sparkles, Code2, Users, GraduationCap, Handshake } from "lucide-react";

export function Wordmark() {
  return <span className="wordmark" aria-label="HerAI temporary wordmark">her<span>AI</span><i aria-hidden="true">✳</i></span>;
}

export function BotanicalArtwork() {
  return <div className="botanical-art" aria-hidden="true">
    <div className="organic-shape shape-rose" /><div className="organic-shape shape-beige" />
    <span className="art-coordinate">51.0447° N · 114.0719° W</span>
    <svg className="botanical-linework" viewBox="0 0 480 480" fill="none">
      <path className="flow-line" d="M45 355C-5 220 130 20 288 50S475 258 353 348 136 415 164 272 348 109 434 178" />
      <g className="botanical-stem" strokeLinecap="round" strokeLinejoin="round">
        <path d="M141 422C197 347 247 263 299 106" />
        <path d="M183 361C139 358 111 322 114 282 154 294 181 319 183 361Z" />
        <path d="M207 323C256 331 294 303 306 263 259 263 225 283 207 323Z" />
        <path d="M231 280C183 268 161 233 166 194 207 212 229 245 231 280Z" />
        <path d="M249 240C289 248 327 220 341 181 296 182 266 202 249 240Z" />
        <path d="M269 191C237 178 224 147 232 117 261 135 272 158 269 191Z" />
        <path d="M287 146C321 150 348 129 360 99 325 100 301 117 287 146Z" />
        <path d="M299 106C281 84 284 62 300 42 315 66 311 86 299 106Z" />
        <path d="M183 361 136 309M207 323 283 283M231 280 185 224M249 240 318 202M269 191 245 142M287 146 337 116" />
      </g>
      <g className="connection-linework"><path d="M89 130 135 90 180 115M350 364 397 322 423 353" /><circle cx="89" cy="130" r="4" /><circle cx="135" cy="90" r="4" /><circle cx="180" cy="115" r="4" /><circle cx="350" cy="364" r="4" /><circle cx="397" cy="322" r="4" /><circle cx="423" cy="353" r="4" /></g>
    </svg>
    <div className="art-note"><span className="tiny-dot" /> Founded in 2023</div>
  </div>;
}

export function Hero() {
  return <section className="hero wrap" aria-labelledby="hero-title">
    <div className="hero-content">
      <div className="eyebrow hero-eyebrow"><span className="tiny-dot" /> 2026–2027 PARTNERSHIPS</div>
      <h1 id="hero-title">Empowering the<br className="desktop-break" /> Next Generation<br className="desktop-break" /> of <span>Women in AI.</span></h1>
      <p>Bringing curious minds together. Breaking barriers.<br className="desktop-break" /> Building a more inclusive future in artificial intelligence.</p>
      <div className="hero-actions"><a className="button button-rose" href="#about">Discover HerAI <ArrowUpRight size={19} /></a><a className="button button-rose" href="#past-events">Explore past events <ArrowUpRight size={19} /></a></div>
      <div className="hero-affiliation"><GraduationCap size={22} strokeWidth={1.4} /><div>University of Calgary<span>Faculty of Science</span></div></div>
    </div>
    <BotanicalArtwork />
    <div className="hero-bottom"><span>Whether you’re a technology company, community organization, or educational institution, there’s an opportunity to make an impact with HerAI.</span><a href="#about" aria-label="Scroll to Who we are"><ArrowDown size={17} /></a></div>
  </section>;
}

export function SectionLabel({number, children}) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

const initiatives = [
  { name: "LEARN", title: "Curiosity into capability.", description: "Hands-on AI and technical workshops that make complex ideas accessible — no matter your starting point.", Icon: Sparkles, className: "learn", tag: "WORKSHOPS & LEARNING" },
  { name: "BUILD", title: "Ideas into real-world impact.", description: "Student-led technical teams and AI projects where collaboration turns new knowledge into something meaningful.", Icon: Code2, className: "build", tag: "TEAMS & AI PROJECTS" },
  { name: "CONNECT", title: "Community into opportunity.", description: "Networking, industry panels and professional development that bridge the gap between campus and career.", Icon: Users, className: "connect", tag: "PEOPLE & POSSIBILITIES" },
];

export function InitiativeCard({initiative}) {
  const {name, title, description, Icon, className, tag} = initiative;
  return <article className={`initiative-card ${className}`}><div className="card-top"><span className="card-icon"><Icon size={24} strokeWidth={1.5} /></span><span className="card-number">0{initiatives.indexOf(initiative) + 1}</span></div><h3>{name}</h3><h4>{title}</h4><p>{description}</p><div className="card-bottom"><span>{tag}</span><ArrowUpRight size={19} /></div></article>;
}

export function About() {
  return <section className="about-section wrap" id="about" aria-labelledby="about-title">
    <div id="about-title"><SectionLabel number="01">WHO WE ARE</SectionLabel></div>
    <div className="about-intro"><div className="community-panel"><Users size={40} strokeWidth={1} aria-hidden="true" /></div><div className="about-copy"><h3>Making AI more accessible<br className="desktop-break" /> and inclusive.</h3><p className="lead">We are HerAI — Women’s Harmony,<br className="desktop-break" /> Empowerment, and Resilience in AI.</p><p>A student-led club affiliated with the Department of Computer Science at the University of Calgary, we’re making artificial intelligence accessible to students across all majors.</p><p>From computer science to the arts, we bring together a multidisciplinary community united by curiosity and a belief that the future of AI should include everyone.</p></div></div>
    <div className="initiative-grid" id="initiatives">{initiatives.map(initiative => <InitiativeCard key={initiative.name} initiative={initiative} />)}</div>
  </section>;
}

const impactAreas = [
  { title: "Technical Education", description: "Through hands-on workshops in artificial intelligence, software development, and emerging technologies, HerAI helps students build practical technical skills beyond the classroom. Our initiatives encourage students to experiment with new tools, strengthen their problem-solving abilities, and gain confidence applying technology to real-world challenges.", Icon: GraduationCap },
  { title: "Community Building", description: "Through hackathons, game nights, and community events, HerAI creates welcoming spaces where students can connect, collaborate, and learn from one another. These experiences foster meaningful relationships across academic disciplines while building a supportive community where students feel encouraged to explore technology together.", Icon: Users },
  { title: "Industry Connections", description: "HerAI bridges the gap between academic learning and the technology industry through networking events, industry panels, and professional development opportunities. By connecting students with industry professionals and supporting meaningful engagement with companies, we help members explore career pathways, gain industry insights, and build valuable professional relationships.", Icon: Handshake },
  { title: "Innovation & Projects", description: "Through initiatives such as our AI Spotlight Series, HerAI celebrates the contributions, experiences, and achievements of women working in artificial intelligence and technology. We also encourage students to explore emerging ideas, showcase innovation, and recognize the diverse perspectives shaping the future of the tech industry.", Icon: Code2 },
];

export function Impact() {
  return <section className="impact-section" id="impact" aria-labelledby="impact-title">
    <div className="wrap impact-body">
      <div id="impact-title"><SectionLabel number="02">OUR IMPACT</SectionLabel></div>
      <div className="impact-area-grid">{impactAreas.map(({ title, description, Icon }) => <article className="impact-area-card" key={title}><Icon size={29} strokeWidth={1.4} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      <div className="impact-numbers"><h3>HerAI by the numbers</h3><div className="stats-grid"><Stat value="20+" label="Community members" /><Stat value="3–4" label="Events per semester" /><Stat value="2" label="Technical workshops annually" /></div></div>
      <p className="impact-partners">Collaborating with the University of Calgary, Mount Royal University and SAIT.</p>
    </div>
  </section>;
}

export function Stat({value, label, text}) {
  return <div className="stat"><span className="stat-value">{value}</span><h3>{label}</h3>{text && <p>{text}</p>}</div>;
}

const pastEvents = [
  {
    title: "Tech Networking Night",
    category: "NETWORKING",
    description: "Co-hosted with six student clubs at the University of Calgary and SAIT, this event gave students an opportunity to explore different areas of Calgary's tech scene. Throughout the evening, interactive networking activities allowed students to build memorable connections with industry professionals.",
    Icon: Users,
    visual: "workshop",
  },
  {
    title: "Cursor Hackathon",
    category: "HACKATHON",
    description: "In partnership with MegaByte SAIT, this hackathon brought together over 200 participants across nearly 40 teams to build and pitch projects with mentorship from industry professionals.",
    Icon: Code2,
    visual: "community",
  },
  {
    title: "HER Tech Connect",
    category: "INDUSTRY CONNECTIONS",
    description: "As the official University of Calgary student partner for Her Tech Connect 2026, HerAI helped connect students with 15 local tech companies. The evening spotlighted women across the sector, fostering meaningful discussions on representation and the future of women in tech.",
    Icon: Sparkles,
    visual: "spotlight",
  },
];

export function EventArtwork({visual, Icon}) {
  return <div className={`event-artwork event-artwork-${visual}`} aria-hidden="true">
    <span className="event-organic event-organic-one" />
    <span className="event-organic event-organic-two" />
    <svg className="event-linework" viewBox="0 0 500 300" fill="none"><path d="M-20 243C85 113 158 294 255 172S401 39 531 98" /><path d="M45 55C135 4 164 104 239 73" /></svg>
    <span className="event-icon"><Icon size={39} strokeWidth={1.15} /></span>
    <span className="event-art-label">HERAI · PAST EVENTS</span>
  </div>;
}

export function EventCard({event, featured}) {
  const {title, category, description, Icon, visual} = event;
  return <article className={`event-card${featured ? " event-card-featured" : ""}`}>
    <EventArtwork visual={visual} Icon={Icon} />
    <div className="event-card-copy"><span className="event-category">{category}</span><h3>{title}</h3><p>{description}</p></div>
  </article>;
}

export function PastEvents() {
  return <section className="past-events-section wrap" id="past-events" aria-labelledby="past-events-title">
    <div id="past-events-title"><SectionLabel number="03">PAST EVENTS</SectionLabel></div>
    <div className="events-heading"><h2>A look back at what<br /><span>we’ve created together.</span></h2><p>Workshops, community gatherings, and conversations that have brought curious minds together over the years.</p></div>
    <div className="events-grid">{pastEvents.map((event, index) => <EventCard key={event.title} event={event} featured={index === 0} />)}</div>
  </section>;
}

export function PartnershipPage() {
  return <div id="top" className="herai-page"><a href="#main" className="skip-link">Skip to content</a><main id="main"><Hero /><div className="mission-strip" aria-hidden="true" /><About /><Impact /><PastEvents /></main></div>;
}