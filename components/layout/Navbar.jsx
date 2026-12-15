'use client'
import {useState} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {useTheme} from 'next-themes'
import {usePathname} from 'next/navigation'
import {Menu,X,Sun,Moon} from 'lucide-react'
export default function Navbar(){
 const [open,setOpen]=useState(false)
 const {resolvedTheme,setTheme}=useTheme()
 const path=usePathname()
 return <header className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-darkTheme border-b dark:border-white/10" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
 <div className="wrap h-20 flex items-center gap-4">
 <Link href="/" className="mr-auto flex gap-3 items-center" onClick={()=>setOpen(false)}><Image src="/logo.png" width={56} height={59} alt="APTC home" priority/><span className="hidden sm:block text-primary dark:text-white font-semibold text-xl tracking-wide leading-tight">APTC<span className="block text-[10px] uppercase tracking-widest">Trading Co. Ltd</span></span></Link>
 <button aria-label="Navigation menu" aria-expanded={open} className="lg:hidden p-2" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 <nav className={(open?'flex':'hidden')+' absolute top-full left-0 w-full flex-col bg-white dark:bg-darkTheme p-6 gap-4 shadow-lg lg:static lg:w-auto lg:flex lg:flex-row lg:shadow-none lg:p-0 lg:gap-8'}>
 {['Home','About','Services','Company Profile','Careers','Contact'].map(label=>{
 const href=label==='Home'?'/':label==='Company Profile'?'/profile':'/'+label.toLowerCase()
 return <Link key={label} aria-current={path===href?'page':undefined} href={href} onClick={()=>setOpen(false)}>{label}</Link>})}</nav>
 <button className="p-3" aria-label="Toggle color theme" onClick={()=>setTheme(resolvedTheme==='dark'?'light':'dark')}><Sun className="hidden dark:block" size={20}/><Moon className="dark:hidden" size={20}/></button>
 </div></header>
}

