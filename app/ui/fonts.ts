// app/ui/fonts.ts
import { Lusitana } from 'next/font/google'

export const lusitana = Lusitana({
  subsets: ['latin'],
  weight: ['400', '700'], // Lusitana has Regular (400) and Bold (700)
  display: 'swap', // Recommended for better performance
})
