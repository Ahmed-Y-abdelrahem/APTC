import Link from 'next/link'
export default function Footer(){return <footer className="bg-[#061c30] text-white py-12"><div className="wrap flex flex-wrap justify-between gap-8">
<div><strong>© {new Date().getFullYear()} APTC</strong><p>Saudi Arabia</p></div>
<div><Link href="/services">Services</Link><Link href="/profile">Company profile</Link><Link href="/careers">Careers</Link></div>
<div><Link href="/contact">Contact us</Link><a href="mailto:info@aptc.sa">info@aptc.sa</a><a href="mailto:business@aptc.sa">business@aptc.sa</a></div>
<div><a href="tel:+966560269377">+966 56 026 9377</a><a href="tel:+966597421581">+966 59 742 1581</a></div></div></footer>}
