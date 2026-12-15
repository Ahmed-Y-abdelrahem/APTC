import {DraftingCompass,Zap,ShieldCheck,Settings,Network,RadioTower,Factory,Activity,Wrench,Boxes} from 'lucide-react'
export const services = [
 ['engineering','Engineering design',DraftingCompass,'Electrical and control system design, load flow and short-circuit studies, protection coordination, earthing and lightning protection.'],
 ['power','Electrical power',Zap,'MV and LV distribution, package substations, transformers, switchgear, motor control centers, generator synchronization, UPS and energy management.'],
 ['safety','Industrial security & safety',ShieldCheck,'Video surveillance, access control, perimeter monitoring, vehicle access, fire alarms and suppression systems.'],
 ['mechanical','Mechanical engineering',Settings,'Industrial piping, steel structures, welding, pressure testing, equipment installation, overhauls and plant turnarounds.'],
 ['control','Automation & control',Network,'PLC, SCADA, DCS and RTU integration, control panels, industrial networks, field instrumentation, calibration and gas detection.'],
 ['communications','Integrated security & low current',RadioTower,'Command centers, fiber and structured cabling, wireless and satellite links, VoIP, public address systems and fleet tracking.'],
 ['oil-gas','Oil & gas facilities',Factory,'Electrical, mechanical and instrumentation work for pipelines, pump stations, tank farms and processing plants, including hazardous-area installations.'],
 ['testing','Testing & commissioning',Activity,'MV and HV cable tests, transformer and relay testing, SCADA loop checks, 13.8 and 33 kV switchgear, and factory and site acceptance tests for ring main units.'],
 ['maintenance','Operations & maintenance',Wrench,'Preventive, predictive and corrective maintenance, condition monitoring, asset integrity, shutdown support and 24/7 emergency service.'],
 ['products','Industrial products & supply',Boxes,'Transformers, panels, batteries, cables, trays, lighting and explosion-proof equipment. Automation products include HMIs, drives, servo motors, sensors, remote I/O and industrial PCs.']
]
export const sectors = ['Power generation','Oil & gas','Electrical transmission','Electrical distribution','Petrochemicals','Industrial manufacturing','Utilities','Infrastructure','Commercial facilities','Water & wastewater','Government projects','Renewable energy']
export const pdf='/APTC-Profile-2026.pdf'
export const base='https://www.aptc.sa'
export function seo(path,title,description){
 const url=base+path
 const images=[{url:base+'/engineering.webp',width:1774,height:887,alt:'APTC power and industrial engineering'}]
 return {title,description,alternates:{canonical:url},openGraph:{type:'website',siteName:'APTC',url,title,description,images},twitter:{card:'summary_large_image',title,description,images:[images[0].url]}}
}
