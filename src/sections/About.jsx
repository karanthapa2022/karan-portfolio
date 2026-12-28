import { motion } from 'motion/react'
import { GraduationCap, BriefcaseBusiness, Code2 } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'B.Sc. CSIT Student',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Experience',
    description: '3 Months Internship',
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'Full-Stack Web Development',
  },
]

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0d0f0d] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            About <span className="text-green-400">Me.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:items-center">

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold leading-relaxed text-white sm:text-3xl">
              Passionate about building
              <span className="text-green-400"> digital experiences</span>{' '}
              that make a difference.
            </h3>

            <p className="mt-7 leading-8 text-gray-400">
              I'm a B.Sc. CSIT student and aspiring Full-Stack Developer
              interested in building modern and functional web applications.
              I enjoy working across frontend and backend technologies,
              learning new tools, and solving real-world problems through code.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              My experience includes working with React, Vue, Laravel,
              Node.js and MySQL. I'm continuously improving my skills
              through personal projects and hands-on development.
            </p>
          </motion.div>

          {/* Highlights */}
          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="rounded-2xl border border-white/10 bg-[#151a16] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/40"
                >
                  <Icon size={27} className="text-green-400" />

                  <h4 className="mt-6 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
