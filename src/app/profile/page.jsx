import {pdf,seo} from '../catalog'
export const metadata=seo('/profile','APTC Company Profile 2026 | PDF','View or download the 34-page APTC profile covering services, products, testing equipment and company qualifications.')
export default function Profile(){return <section className="wrap space">
<p className="eyebrow">APTC · 34 pages</p><h1 className="headline">Company profile 2026</h1>
<div className="actions mb-8"><a className="action" href={pdf} download>Download PDF · 6.5 MB</a><a className="action outlineBtn" href={pdf} target="_blank" rel="noopener">Open in new tab ↗</a></div>
<iframe title="APTC corporate profile 2026" src={pdf} className="w-full h-[75vh] rounded-xl border"/></section>}
