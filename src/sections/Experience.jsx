import { motion } from 'motion/react'
import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react'

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#0d0f0d] px-6 py-28 lg:px-10"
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
            My journey
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Work <span className="text-green-400">Experience.</span>
          </h2>
        </motion.div>

        {/* Experience card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 max-w-4xl"
        >
          <div className="absolute bottom-0 left-7 top-0 w-px bg-green-400/30" />

          <div className="relative pl-16">
            <div className="absolute left-0 top-8 flex h-14 w-14 items-center justify-center rounded-full border border-green-400/30 bg-[#151a16]">
              <BriefcaseBusiness size={24} className="text-green-400" />
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#151a16] p-7 transition-all duration-300 hover:border-green-400/40 sm:p-10">

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="rounded-full border border-green-400/20 bg-green-400/10 px-4 py-1.5 text-xs font-medium text-green-400">
                  Internship
                </span>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <CalendarDays size={16} />
                  <span>3 Months</span>
                </div>
              </div>

              <h3 className="mt-7 text-2xl font-bold text-white">
                Web Development Intern
              </h3>

              <p className="mt-2 text-lg font-medium text-green-400">
                VolcusSoft Pvt. Ltd.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                <MapPin size={16} />
                Nepal
              </div>

              <p className="mt-7 leading-8 text-gray-400">
                Built CRUD and application features with PHP and Laravel,
                worked with MySQL, gained exposure to REST APIs, and built
                responsive interfaces with Tailwind CSS.
              </p>

              <div className="mt-8">
                <h4 className="text-sm font-semibold text-white">
                  Technologies & Skills
                </h4>

                <div className="mt-4 flex flex-wrap gap-3">
                  {['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Tailwind CSS'].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
