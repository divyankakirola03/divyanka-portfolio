import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans=Geist({variable:"--font-geist-sans",subsets:["latin"]});
const geistMono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export const metadata:Metadata={title:"Divyanka Kirola | Cybersecurity & Digital Forensics",description:"Cybersecurity portfolio of Divyanka Kirola — digital forensics, network security, practical security tools and community leadership.",keywords:["Divyanka Kirola","Cybersecurity","Digital Forensics","Network Security","CyberZee"],openGraph:{title:"Divyanka Kirola | Cybersecurity Portfolio",description:"Building at the intersection of cybersecurity, digital forensics and technology.",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><body className="min-h-full">{children}</body></html>}
