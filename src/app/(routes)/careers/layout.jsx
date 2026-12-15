import {Banner} from '../../Company'
import {seo} from '../../catalog'
export const metadata=seo('/careers','Engineering Careers | APTC','Apply to join the APTC engineering team in Saudi Arabia and submit your CV.')
export default function Layout({children}){return <><Banner photo="Engineering" label="Careers" title="Join our engineering team">Work across electrical, mechanical and industrial projects in Saudi Arabia.</Banner>{children}</>}
