import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'ETV WIN Creator Portal',
  description: 'Producer-first OTT platform powered by ETV WIN. Every story begins with a dream. Upload, publish, and reach audiences across mobile, web, smart TVs and beyond.',
  keywords: ['OTT', 'Producer', 'Streaming', 'Filmmakers', 'Directors', 'ETV WIN', 'Cinema'],
  openGraph: {
    title: 'ETV WIN Creator Portal',
    description: 'Producer-first OTT platform powered by ETV WIN.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#03050B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="bg-[#03050B] text-white antialiased overflow-x-hidden grain vignette">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
