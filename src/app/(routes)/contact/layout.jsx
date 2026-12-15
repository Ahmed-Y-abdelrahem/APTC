import {Banner} from '../../Company'
import {seo} from '../../catalog'
export const metadata=seo('/contact','Contact APTC | Engineering Enquiries','Contact our Saudi team for project enquiries, technical support and industrial product requests.')
export default function Layout({children}){return <><Banner photo="Buildings" label="Contact APTC" title="Talk to our engineering team">Share your project scope, location and schedule, or reach our team directly by phone and email.</Banner>{children}</>}
