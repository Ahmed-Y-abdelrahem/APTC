import Motion from './Motion'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
export default function ClientLayout({children}){return <>
<a className="sr-only focus:not-sr-only focus:fixed focus:z-[60] bg-white text-primary" href="#content">Skip to content</a>
<Navbar/><Motion/><main tabIndex={-1} id="content" className="pt-20 min-h-screen">{children}</main><Footer/></>}
