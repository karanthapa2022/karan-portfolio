import { motion } from 'motion/react'
import { ArrowDown, Code2, BriefcaseBusiness, Mail, Download } from 'lucide-react'
import profileImage from '../assets/profile-optimized.jpg'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 lg:px-10"
    >
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-green-400/10 blur-[130px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2">
            <span className="h-2 w-2 motion-safe:animate-pulse rounded-full bg-green-400" />
            <span className="text-sm text-green-300">
              Available for opportunities
            </span>
          </div>

          <p className="mb-4 text-lg text-gray-400">Hello, I'm</p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Karan
            <br />
            Thapa<span className="text-green-400">.</span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-gray-300 sm:text-2xl">
            Full-Stack Developer
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
            I build modern, responsive and user-friendly web applications.
            Passionate about turning ideas into meaningful digital experiences
            using modern technologies.
          </p>

          
<div className="mt-10 flex flex-wrap gap-4">
  <a
    href="#projects"
    className="rounded-full bg-green-400 px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-green-300"
  >
    Explore My Work
  </a>

  <a
    href="#contact"
    className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-white transition-all duration-300 hover:border-green-400 hover:text-green-400"
  >
    Contact Me
  </a>

  <a
    href="/karan-thapa-cv.pdf"
    download="Karan-Thapa-CV.pdf"
    className="flex items-center gap-2 rounded-full border border-green-400/30 px-7 py-3.5 font-medium text-green-400 transition-all duration-300 hover:-translate-y-1 hover:bg-green-400/10"
  >
    <Download size={18} />
    Download CV
  </a>
</div>


          {/* Social links */}
          <div className="mt-12 flex items-center gap-6">
            <span className="text-sm text-gray-400">Find me on</span>

            <a
              href="https://github.com/karanthapa2022"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-green-400"
              aria-label="GitHub"
            >
              <Code2 size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/karanthapa2002/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-green-400"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={21} />
            </a>

            <a
              href="mailto:karanthapa2022@gmail.com"
              className="text-gray-400 transition-colors hover:text-green-400"
              aria-label="Email"
            >
              <Mail size={21} />
            </a>
          </div>
        </motion.div>

        {/* Profile visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-full bg-green-400/10 blur-[100px]" />

          <div className="relative aspect-square overflow-hidden rounded-3xl border border-green-400/20 bg-[#151a16] shadow-[0_0_60px_rgba(74,222,128,0.08)]">
          <img
            src={profileImage}
            alt="Karan Thapa"
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 rounded-2xl border border-white/10 bg-[#151a16] p-5 shadow-2xl">
            <p className="text-2xl font-bold text-green-400">3</p>
            <p className="mt-1 text-xs text-gray-400">
              Months Internship
            </p>
          </div>

          <div className="absolute -right-4 top-10 rounded-xl border border-white/10 bg-[#151a16] px-4 py-3">
            <p className="text-sm font-medium text-white">
              React · Laravel
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Web Development
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-400 md:flex"
      >
        <span className="text-xs tracking-widest">SCROLL DOWN</span>
        <ArrowDown size={18} />
      </motion.a>
    </section>
  )
}

export default Hero
