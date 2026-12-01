"use client";
import { useState } from "react";
import Link from "next/link";
import About from "./components/About";
import Contact from "./components/Contact";
import Navbar from "./components/navbar";

const projects = [
  { n: "01", type: "DIGITAL FORENSICS / FLAGSHIP", name: "ForensiX", desc: "A digital forensics investigation platform for evidence analysis, MD5 and SHA-256 verification, metadata and EXIF extraction, chain of custody, duplicate detection and investigation reports.", stack: ["Python", "Flask", "SQLite", "ExifTool"], href: "https://github.com/divyankakirola03/ForensiX-Digital-Forensics-Platform", live: "https://forensix-digital-forensics-platform-2.onrender.com", visual: "forensic" },
  { n: "02", type: "CYBERSECURITY / CTF", name: "CTF Platform", desc: "A challenge-driven environment for practical security learning, technical exploration and Capture The Flag experiences.", stack: ["CTF", "Web Security", "Cryptography"], href: "https://github.com/divyankakirola03/ctf-platform-v2", visual: "ctf" },
  { n: "03", type: "NETWORK SECURITY / PYTHON", name: "Network IDS", desc: "A Python-based intrusion detection system focused on monitoring network activity and identifying suspicious traffic patterns.", stack: ["Python", "Scapy", "Network Security"], href: "https://github.com/divyankakirola03/network-ids", visual: "network" },
  { n: "04", type: "COMPUTER VISION / PYTHON", name: "Hand Gesture Recognition", desc: "A real-time computer vision project that recognises hand gestures and maps them to interactive actions.", stack: ["Python", "OpenCV", "MediaPipe"], href: "https://github.com/divyankakirola03/HandGestureProject", visual: "vision" },
  { n: "05", type: "SECURITY AUTOMATION / SOC", name: "SOC AI Automation", desc: "An AI-powered security operations concept integrating Wazuh, TheHive, Cortex, Shuffle SOAR and machine-learning workflows.", stack: ["Wazuh", "TheHive", "Cortex", "Shuffle SOAR"], href: "https://github.com/divyankakirola03/SOC-AI-Automation-Platform", visual: "soc" },
];

const skills = ["Python", "JavaScript", "C / C++", "SQL", "Kali Linux", "Nmap", "Burp Suite", "Wireshark", "Autopsy", "FTK Imager", "Git & GitHub", "Network Security"];

export default function Home() {
  const [entered, setEntered] = useState(false);
  if (!entered) return (
    <main className="entry-screen">
      <div className="entry-grain" />
      <div className="entry-glow entry-glow-one" /><div className="entry-glow entry-glow-two" />
      <div className="entry-frame">
        <div className="entry-topline"><span>DK / PERSONAL PORTFOLIO</span><span>EST. 2026</span></div>
        <div className="entry-content">
          <div className="entry-photo-wrap entry-portrait-placeholder"><div className="entry-photo-ring" /><div className="entry-portrait-art"><span className="portrait-index">DK / 026</span><strong>DK<span>.</span></strong><i>ROOTED IN CURIOSITY<br/>DRIVEN BY SECURITY</i><div className="portrait-crosshair">+</div></div><span className="entry-photo-tag">CYBERSECURITY · DIGITAL FORENSICS</span></div>
          <div className="entry-copy"><p className="entry-kicker"><i /> SECURITY MINDED. BUILT DIFFERENT.</p><h1>Divyanka<br/><em>Kirola<span>.</span></em></h1><p className="entry-description">I don’t just study how systems work. I get inside the details, investigate what breaks and build things that make them stronger.</p><button className="entry-button" onClick={() => setEntered(true)}>STEP INSIDE <span>↗</span></button><p className="entry-hint">CYBERSECURITY / DIGITAL FORENSICS / COMMUNITY</p></div>
        </div>
        <div className="entry-bottomline"><span>01 — THE INTRODUCTION</span><span>SCROLL LESS · EXPLORE MORE</span></div>
      </div>
      <span className="entry-side-note">INDEPENDENTLY CURIOUS / ALWAYS LEARNING</span>
    </main>
  );
  return (
    <main className="site-shell min-h-screen overflow-hidden">
      <Navbar />
      <section id="home" className="hero-section relative flex min-h-[calc(100svh-76px)] items-center px-5 py-20 sm:px-8 lg:px-16">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div className="hero-copy">
            <div className="eyebrow mb-7"><span className="status-dot" /> CYBERSECURITY PORTFOLIO <span className="eyebrow-line" /> 2026</div>
            <p className="mb-4 text-sm font-medium tracking-[.18em] text-violet-300">HELLO, WORLD. I&apos;M</p>
            <h1 className="hero-name">Divyanka<br/><span>Kirola<span className="name-period">.</span></span></h1>
            <p className="hero-description mt-8 max-w-xl">I build at the intersection of <strong>cybersecurity</strong>, digital forensics and technology — turning curiosity into practical tools, secure systems and communities that learn together.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="button-primary">Explore my work <span>↗</span></a>
              <a href="#contact" className="button-ghost">Let&apos;s connect</a>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-wide text-white/40"><span>⌁ DIGITAL FORENSICS</span><span>⌁ NETWORK SECURITY</span><span>⌁ COMMUNITY LEADERSHIP</span></div>
          </div>
          <div className="hero-console-wrap">
            <div className="console-glow" />
            <div className="hero-console">
              <div className="console-top"><div className="console-dots"><i/><i/><i/></div><span>divyanka@kali: ~/portfolio</span><span className="console-lock">⌑ SECURE</span></div>
              <div className="console-body">
                <p className="terminal-muted">┌──(divyanka㉿kali)-[~]</p><p className="terminal-muted">└─$ whoami</p>
                <p className="terminal-output">cybersecurity_builder</p>
                <p className="terminal-muted mt-5">└─$ cat profile.json</p>
                <div className="terminal-json"><p><b>{"{"}</b></p><p><span>&quot;name&quot;</span>: <em>&quot;Divyanka Kirola&quot;</em>,</p><p><span>&quot;focus&quot;</span>: <em>&quot;Digital Forensics&quot;</em>,</p><p><span>&quot;role&quot;</span>: <em>&quot;Builder &amp; Community Lead&quot;</em>,</p><p><span>&quot;status&quot;</span>: <em className="online-text">&quot;Always exploring&quot;</em></p><p><b>{"}"}</b></p></div>
                <p className="terminal-muted mt-5">└─$ <span className="terminal-cursor">█</span></p>
              </div>
              <div className="console-footer"><span><i className="status-dot"/> SYSTEM ONLINE</span><span>DELHI NCR, INDIA</span></div>
            </div>
            <div className="float-chip chip-top"> <span>✳</span> curious by default</div>
            <div className="float-chip chip-bottom"><span className="chip-pulse"/> building something useful</div>
          </div>
        </div>
        <a href="#work" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="signal-strip"><div className="signal-track"><span>BUILD WITH PURPOSE ✳</span><span>THINK LIKE AN INVESTIGATOR ✳</span><span>SECURE BY DESIGN ✳</span><span>LEARN. BUILD. SHARE. ✳</span><span>BUILD WITH PURPOSE ✳</span><span>THINK LIKE AN INVESTIGATOR ✳</span></div></section>

      <section id="work" className="section-wrap work-section">
        <div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Things I&apos;ve<br/><span>built<span className="violet-dot">.</span></span></h2></div><p className="section-intro">A collection of experiments, tools and platforms across digital forensics, cybersecurity, network defence and computer vision.</p></div>
        <div className="flip-card-grid">{projects.map((project) => <details className="flip-card" key={project.n}>
          <summary onTouchStart={(e) => { e.preventDefault(); const card = e.currentTarget.parentElement; if (card) card.open = !card.open; }} className={"flip-card-inner card-"+project.visual}>
            <div className="flip-front"><div className="flip-card-top"><span>PROJECT / {project.n}</span><span className="flip-open">↗</span></div><div className="flip-art"><span className="flip-art-mark">{project.visual==="forensic"?"FX":project.visual==="ctf"?"{ }":project.visual==="network"?"⌁":project.visual==="vision"?"✳":"◎"}</span><span className="flip-art-caption">{project.type}</span></div><div className="flip-front-bottom"><h3>{project.name}</h3><span>EXPLORE PROJECT <b>↗</b></span></div></div>
            <div className="flip-back"><span className="flip-back-kicker">THE BUILD / {project.n}</span><h3>{project.name}</h3><p>{project.desc}</p><div className="tag-list">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><div className="flip-links"><a href={project.href} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>SOURCE CODE ↗</a>{project.live&&<a href={project.live} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>LIVE PROJECT ↗</a>}</div><span className="flip-back-hint">BACK TO OVERVIEW ↻</span></div>
          </summary>
        </details>)}</div>
      </section>

      <section className="interlude"><div className="interlude-grid"/><p className="eyebrow">THE WAY I SEE IT</p><h2>Security is not<br/>just studied<span>.</span><br/><em>It&apos;s built.</em></h2><p>Curiosity is the starting point. Building, testing and sharing is how I make it count.</p></section>

      <section className="section-wrap skills-section"><div className="section-heading"><div><p className="eyebrow">02 / TOOLKIT</p><h2>My digital<br/><span>arsenal<span className="violet-dot">.</span></span></h2></div><p className="section-intro">Tools and technologies I use to investigate, create, automate and understand the systems around us.</p></div><div className="skills-grid">{skills.map((skill,i)=><div className="skill-pill" key={skill}><span>0{i+1}</span>{skill}<b>↗</b></div>)}</div></section>

      <section className="leadership-banner"><div className="leadership-copy"><p className="eyebrow">03 / BEYOND THE CODE</p><h2>Building people<br/>who build things<span>.</span></h2><p>As Lead of CyberZee, I help turn cybersecurity curiosity into hands-on workshops, CTF experiences and a community where people learn by doing.</p><Link href="/leadership" className="button-primary">Explore my leadership <span>↗</span></Link></div><div className="leadership-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="leadership-core">CZ<span>.</span></div><div className="orbit-label label-a">COMMUNITY</div><div className="orbit-label label-b">LEARN / BUILD</div><div className="orbit-label label-c">CYBERZEE</div></div></section>
      <About />
      <Contact />
    </main>
  );
}
