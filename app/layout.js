import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'GuardIn — AI-Powered Visitor & Access Intelligence',
  description: 'Digitize every entry, secure every workplace. GuardIn by Pagami Group.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
              <header className="fixed w-full z-50 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b shadow-sm">
                  <div className="container flex items-center justify-between py-6">
                      {/* Left side - logo and tagline */}
                      <div className="flex items-center gap-3">
                          <img
                              src="/images/logo.png"
                              alt="GuardIn Logo"
                              className="h-12 w-auto"
                          />
                          <div className="hidden sm:block text-sm text-guardinBlue font-medium">
                             
                          </div>
                      </div>


                      {/* Right side - navigation */}
                      <nav className="flex items-center gap-6 text-sm">
                          <Link href="/" className="hover:text-guardinBlue transition">Home</Link>
                          <Link href="/visitor" className="hover:text-guardinBlue transition">Visitor</Link>
                          <Link href="/material" className="hover:text-guardinBlue transition">Material</Link>
                          {/*<Link href="/incident" className="hover:text-guardinBlue transition">Incident</Link>*/}
                          <Link href="/contact" className="hover:text-guardinBlue transition">Contact</Link>

                          <Link
                              href="/contact"
                              className="ml-4 px-5 py-3 rounded-lg bg-guardinBlue text-white hover:bg-[#0b2340] transition"
                          >
                              Book a Demo
                          </Link>

                      </nav>
                  </div>
              </header>
        <main>{children}</main>
              <footer className="border-t mt-12 bg-[#F8FAFC]">
                  <div className="container py-10 flex flex-col md:flex-row items-center justify-between text-[#1E3A5F]">
                      {/* Left side: Logo + Text in one row */}
                      <div className="flex items-center space-x-3">
                          <img
                              src="/images/Shieldlogo.png"
                              alt="GuardIn Logo"
                              className="h-10 w-auto"
                          />
                          <div className="text-sm">
                              © 2025 <span className="font-semibold">GuardIn</span> by Unique Datacom — Operating in India, UAE & USA
                          </div>
                      </div>

                      {/* Right side: Tagline */}
                      <div className="mt-4 md:mt-0 text-sm text-[#1E3A5F]">
                          Privacy-first • SaaS & Edge-ready
                      </div>
                  </div>
              </footer>

      </body>
    </html>
  )
}
