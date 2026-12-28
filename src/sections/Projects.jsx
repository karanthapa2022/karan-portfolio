import { motion } from 'motion/react'
import { ArrowUpRight, Code2 } from 'lucide-react'
import roamnepuraImage from '../assets/roamnepura-optimized.jpg'
import novairImage from '../assets/novair-optimized.jpg'

const projects = [
  {
    number: '01',
    name: 'RoamNePura',
    category: 'Travel & Tourism Platform',
    description:
      'A travel and tourism platform where visitors can explore destinations, discover tours and make bookings. Built with a focus on usability and efficient booking management.',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    color: 'from-emerald-500/20 to-transparent',
    status: 'Full-Stack Development',
    image: roamnepuraImage,
  },
  {
    number: '02',
    name: 'NOVAIR',
    category: 'E-commerce Showcase',
    description:
      'A modern eyewear e-commerce experience designed to showcase products through a clean interface, interactive shopping features and a contemporary visual identity.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    color: 'from-blue-500/20 to-transparent',
    status: 'Personal Project',
    image: novairImage,
  },
]

function Projects() {
  return (
    <section
      id="projects"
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
            Selected work
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Featured <span className="text-green-400">Projects.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            A selection of projects that demonstrate my development
            skills, creativity and passion for building useful applications.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#151a16] transition-all duration-300 hover:-translate-y-2 hover:border-green-400/30"
            >

              
{/* Project screenshot */}
<div className="group/image relative aspect-[1600/821] overflow-hidden bg-[#111]">
  <img
    src={project.image}
    alt={`${project.name} website screenshot`}
    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

  <span className="absolute left-7 top-7 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs text-white backdrop-blur-md">
    PROJECT / {project.number}
  </span>

  <span className="absolute bottom-7 right-7 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs text-white backdrop-blur-md">
    {project.status}
  </span>
</div>


              {/* Project information */}
              <div className="p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-bold text-white">
                    {project.name}
                  </h3>

                  <ArrowUpRight
                    size={24}
                    className="text-gray-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-green-400"
                  />
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                
<div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
  {project.name === 'RoamNePura' ? (
    <>
      <a
        href="https://github.com/karanthapa2022/RoamNePura-New"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-green-400"
      >
        <Code2 size={17} />
        Frontend
        <ArrowUpRight size={14} />
      </a>

      <a
        href="https://github.com/karanthapa2022/RoamNePura-backend"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-green-400"
      >
        <Code2 size={17} />
        Backend
        <ArrowUpRight size={14} />
      </a>

      <span className="text-xs text-gray-400">
        Live demo coming soon
      </span>
    </>
  ) : (
    <span className="text-sm text-gray-400">
      Personal project · In progress
    </span>
  )}
</div>

              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects
