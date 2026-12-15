import {Banner} from '../Company'
import {pdf,seo} from '../catalog'
export const metadata=seo('/profile','APTC Company Profile 2026 | PDF','View or download the 34-page APTC profile covering services, products, testing equipment and company qualifications.')
export default function Profile(){return <><Banner photo="power" label="APTC · 34 pages" title="Company profile 2026">Browse our capabilities, team and vendor registrations, or save the full document for your procurement review.</Banner><section className="wrap space">
<h2 className="headline">Read the profile</h2>
<div className="actions mb-8"><a className="action" href={pdf} download>Download PDF · 6.5 MB</a><a className="action outlineBtn" href={pdf} target="_blank" rel="noopener">Open in new tab ↗</a></div>
<iframe title="APTC corporate profile 2026" src={pdf} className="w-full h-[75vh] rounded-xl border"/></section></>}

