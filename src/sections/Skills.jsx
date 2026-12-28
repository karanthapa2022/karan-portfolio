import { motion } from 'motion/react'
import {
  Code2,
  Server,
  Database,
  Wrench,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Code2,
    skills: ['React.js', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: ['Laravel', 'PHP', 'Node.js', 'Express.js (Learning)', 'REST APIs'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL', 'MongoDB (Learning)'],
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Vite', 'VS Code', 'Postman', 'Figma'],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0a0a0a] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
            My expertise
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Technical <span className="text-green-400">Skills.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            Technologies and tools I use to build modern web applications
            and bring digital ideas to life.
          </p>
        </motion.div>

        {/* Skill cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">

          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="rounded-2xl border border-white/10 bg-[#151a16] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/40"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-green-400/10 p-3">
                    <Icon size={25} className="text-green-400" />
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition-all duration-300 hover:border-green-400/40 hover:bg-green-400/10 hover:text-green-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default Skills
