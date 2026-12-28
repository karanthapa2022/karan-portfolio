import { ArrowUp } from 'lucide-react'

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">

        {/* Logo */}
        <a href="#home" className="flex shrink-0 items-center">
          <img
            src="/favicon1.png"
            alt="Karan Thapa logo"
            className="block h-10 w-10 object-contain"
          />
        </a>

        {/* Footer navigation */}
        <div className="flex flex-wrap justify-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 transition-colors hover:text-green-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Karan Thapa. All rights reserved.
        </p>

        {/* Back to top */}
        <a
          href="#home"
          aria-label="Back to top"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-green-400 hover:text-green-400"
        >
          <ArrowUp size={18} />
        </a>

      </div>
    </footer>
  )
}

export default Footer
