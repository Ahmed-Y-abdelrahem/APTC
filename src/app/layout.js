import "./globals.css"; import "./corporate.css"; import "./experience.css"; import "./slides.css"; import "./inner.css";
import { ovo, outfit } from "./fonts";
import ClientLayout from "./ClientLayout";
import { ThemeProvider } from "next-themes";

import {base} from './catalog'
const company={'@context':'https://schema.org','@type':'Organization','@id':base+'/#company',name:'APTC',url:base,logo:base+'/logo.png',foundingDate:'2004',email:'info@aptc.sa',telephone:'+966560269377',areaServed:'Saudi Arabia'}

export default function RootLayout({ children }) {
  return (
    <html data-scroll-behavior="smooth"
      lang="en"
      className={`${ovo.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="font-outfit antialiased overflow-x-hidden leading-8 bg-white text-slate-900 dark:bg-darkTheme dark:text-white"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(company)}}/><ClientLayout>{children}</ClientLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}


