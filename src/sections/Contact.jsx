import { motion } from 'motion/react'
import {
  Mail,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Send,
} from 'lucide-react'

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0d0f0d] px-6 py-28 lg:px-10"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-green-400/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
            Get in touch
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Have a project in
            <span className="text-green-400"> mind?</span>
            <br />
            Let's work together.
          </h2>

          <p className="mt-7 max-w-xl leading-8 text-gray-400">
            I'm always interested in discussing new opportunities,
            creative projects and collaborations. Feel free to reach out.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 flex flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-[#151a16] p-8 sm:flex-row sm:items-center sm:p-12"
        >
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-400/10">
              <Mail size={27} className="text-green-400" />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-white">
              Let's start a conversation.
            </h3>

            <p className="mt-3 text-gray-400">
              Send me an email and let's discuss your ideas.
            </p>

            <a
  href="mailto:karanthapa2022@gmail.com"
  className="mt-6 inline-block text-lg font-medium text-green-400 transition-colors hover:text-green-300"
>
  karanthapa2022@gmail.com
</a>
          </div>

          <a
            href="mailto:karanthapa2022@gmail.com"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-green-400 px-7 py-4 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-green-300"
          >
            <Send size={18} />
            Say Hello
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <span className="text-sm text-gray-400">
            Connect with me:
          </span>

          <a
            href="https://github.com/karanthapa2022"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-green-400"
          >
            <Code2 size={19} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/karanthapa2002/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-green-400"
          >
            <BriefcaseBusiness size={19} />
            LinkedIn
          </a>
        </div>

      </div>
    </section>
  )
}

export default Contact
