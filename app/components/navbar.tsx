"use client";
import { useState } from "react";
export default function Navbar(){
 const [open,setOpen]=useState(false);
 const links=[["Home","#home"],["Work","#work"],["About","#about"],["Leadership","/leadership"]];
 return <header className="nav-shell"><nav className="nav-inner"><a className="brand" href="/#home"><span className="brand-mark">DK</span>DIVYANKA KIROLA</a><div className="nav-links">{links.map(([label,href])=><a key={label} href={href}>{label}</a>)}<a className="nav-cta" href="/#contact">Let&apos;s talk ↗</a></div><button className="menu-button" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"✕":"☰"}</button></nav>{open&&<div className="mobile-links">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label} ↗</a>)}<a href="/#contact" onClick={()=>setOpen(false)}>Contact ↗</a></div>}</header>
}
