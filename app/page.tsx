"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu as MenuIcon, X, Sparkles, Code2, GraduationCap, Layers3, Check } from "lucide-react";

const projects = [
  { no: "01", name: "FundedNaija", type: "Trading technology · Fintech", desc: "A prop trading experience designed around clear challenges, trader journeys and a confident digital identity.", tags: ["Fintech", "Trading platform", "Dashboard"] },
  { no: "02", name: "EscrowMe", type: "Marketplace · Payments", desc: "A safer way for buyers and sellers to transact, with protected payments and transparent transaction progress.", tags: ["Marketplace", "Escrow", "Payments"] },
  { no: "03", name: "PayPlan", type: "Personal finance · SaaS", desc: "A payday companion that brings salary planning, bills and subscription tracking into one simple experience.", tags: ["Personal finance", "SaaS", "Mobile-first"] },
  { no: "04", name: "Kapital Desk", type: "Financial intelligence · Media", desc: "A financial intelligence and market media concept connecting market coverage, research and broker discovery.", tags: ["Market intelligence", "Media", "Research"] }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main>
    <header className="nav">
      <a className="brand" href="#" aria-label="BUILDRIQ home"><span className="brand-mark">B</span><span>BUILDRIQ</span></a>
      <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? "Close" : "Menu"} {menuOpen ? <X size={17}/> : <MenuIcon size={17}/>}</button>
      <a className="nav-cta" href="#contact">Start a project <ArrowUpRight size={16}/></a>
    </header>
    {menuOpen && <div className="menu-panel"><a onClick={() => setMenuOpen(false)} href="#studio">The Studio</a><a onClick={() => setMenuOpen(false)} href="#academy">The Academy</a><a onClick={() => setMenuOpen(false)} href="#work">Selected work</a><a onClick={() => setMenuOpen(false)} href="#contact">Contact</a></div>}
    <section className="hero" id="studio">
      <div className="eyebrow"><span/> THE STUDIO</div>
      <h1>Digital products<br/>with <em>purpose.</em></h1>
      <div className="hero-bottom"><p>Good technology should make things clearer, simpler and more useful. We combine product thinking, design and AI-assisted development to get there.</p><a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight/></a></div>
    </section>
    <section className="services">
      {[
        ["01","Websites that move business forward","Distinctive, high-performing websites that turn attention into enquiries, trust and action.",["Business websites","Landing pages","E-commerce"]],
        ["02","Applications built around real problems","Useful digital products with considered user journeys, practical features and room to grow.",["Web apps","Marketplaces","SaaS platforms"]],
        ["03","AI automation that gives time back","Thoughtful workflows that reduce repetitive work and help teams operate with more clarity.",["AI workflows","Integrations","Operations"]],
      ].map(([n,t,d,tags]) => <article className="service" key={n as string}><span className="number">{n}</span><div><h2>{t}</h2><p>{d}</p><div className="tags">{(tags as string[]).map(tag=><span key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="service-arrow"/></article>)}
    </section>
    <section className="academy" id="academy"><div className="eyebrow"><span/> THE ACADEMY</div><div className="academy-grid"><h2>Learn to build.<br/><em>Build to grow.</em></h2><div><p>BUILDRIQ Academy makes digital creation practical. Learn to use AI and modern no-code tools to turn ideas into websites, apps and digital businesses — even if you are starting from zero.</p><a className="text-link" href="#contact">Explore learning with us <ArrowUpRight size={16}/></a></div></div><div className="learning"><div><Sparkles/><b>AI-powered creation</b><span>Use AI as a practical building partner.</span></div><div><Code2/><b>Build real projects</b><span>Learn by making useful digital products.</span></div><div><GraduationCap/><b>Guided learning</b><span>Structured lessons, support and mentorship.</span></div></div></section>
    <section className="work" id="work"><div className="section-head"><div><div className="eyebrow"><span/> SELECTED WORK</div><h2>Ideas made <em>real.</em></h2></div><p>A selection of digital products and brand experiences in our portfolio.</p></div><div className="project-grid">{projects.map(p=><article className="project" key={p.name}><div className={"project-image project-art project-art-" + p.no}><img src={"/images/" + (p.no === "01" ? "fundednaija" : p.no === "02" ? "escrowme" : p.no === "03" ? "payplan" : "kapital-desk") + "-showcase.webp"} alt={p.name + " project showcase"} loading="lazy" /><span className="project-index">{p.no}</span></div><div className="project-meta"><div><h3>{p.name}</h3><small>{p.type}</small></div><ArrowUpRight size={20}/></div><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div><p className="portfolio-note">Project visuals are presented as portfolio concepts and product explorations. Product availability and development status may vary.</p></section>
    <section className="approach"><div className="eyebrow"><span/> HOW WE WORK</div><div className="approach-grid"><h2>From first thought<br/>to <em>finished product.</em></h2><div className="steps">{[["01","Understand","We clarify the problem, audience and outcome."],["02","Shape","We map the experience and define what matters."],["03","Build","We design and develop with modern tools and AI."],["04","Improve","We test, refine and prepare for what comes next."]].map(s=><div className="step" key={s[0]}><span>{s[0]}</span><div><b>{s[1]}</b><p>{s[2]}</p></div><Check size={16}/></div>)}</div></div></section>
    <section className="contact" id="contact"><div className="eyebrow"><span/> HAVE AN IDEA?</div><h2>Let's build<br/><em>something useful.</em></h2><div className="contact-bottom"><p>Tell us what you are thinking. We can help you shape the idea and work out the next step.</p><a href="mailto:buildriq.pro@buildriq.pro" className="contact-link">buildriq.pro@buildriq.pro <ArrowUpRight/></a></div></section>
    <footer><a className="brand" href="#"><span className="brand-mark">B</span><span>BUILDRIQ</span></a><span>Build what you imagine.</span><span>© {new Date().getFullYear()} BUILDRIQ</span></footer>
  </main>;
}