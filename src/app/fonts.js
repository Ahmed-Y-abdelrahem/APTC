import { Ovo } from 'next/font/google'
import { Outfit } from 'next/font/google'

export const ovo = Ovo({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-ovo',
})

export const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300','400','500','600','700'],
  variable: '--font-outfit',
})
