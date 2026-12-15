import { ExternalLink } from 'lucide-react'
import { useLanguage, translations } from "@/store/language"
import { motion } from "framer-motion"

// Import images to ensure Vite processes them correctly
import plus_plan from "@/assets/projects/plus_plan.webp"
import gt_intel from "@/assets/projects/gt_intel.webp"
import flowworld from "@/assets/projects/flowworld.webp"
import mision_argentina from "@/assets/projects/mision_argentina.webp"
import fuds_organic from "@/assets/projects/fuds_organic.webp"
import gpt_fusion from "@/assets/projects/gpt_fusion.webp"
import leadership from "@/assets/projects/leadership.webp"

export const PortfolioProjects = () => {
  const { language } = useLanguage();
  const t = translations[language].projects;

  const projects: {
    title: string
    tag: string
    desc: string
    image: string
    color: string
    text?: string
    link?: string
  }[] = [
    {
      title: "Plus Plan",
      tag: t.items.plus_plan.tag,
      desc: t.items.plus_plan.desc,
      image: plus_plan,
      color: "bg-[#F9FF00]",
      link: "https://plusplan.app/"
    },
    {
      title: "GT-INTEL",
      tag: t.items.gt_intel.tag,
      desc: t.items.gt_intel.desc,
      image: gt_intel,
      color: "bg-black",
      text: "text-white",
      link: "https://gt-in.web.app/"
    },
    {
      title: "FlowWorld",
      tag: t.items.flowworld.tag,
      desc: t.items.flowworld.desc,
      image: flowworld,
      color: "bg-[#FF0004]",
      text: "text-white",
      link: "https://flowworld.web.app/"
    },
    {
      title: "Misión Argentina",
      tag: t.items.mision_arg.tag,
      desc: t.items.mision_arg.desc,
      image: mision_argentina,
      color: "bg-[#F9FF00]",
      link: "https://plusplan.app/mision-argentina/"
    },
    {
      title: "Fuds Organic",
      tag: t.items.fuds.tag,
      desc: t.items.fuds.desc,
      image: fuds_organic,
      color: "bg-[#FF0004]",
      text: "text-white",
      link: "https://www.instagram.com/fudesol/"
    },
    {
      title: "GPT Fusion Portfolio",
      tag: t.items.gpt.tag,
      desc: t.items.gpt.desc,
      image: gpt_fusion,
      color: "bg-white",
    },
    {
      title: "Global Strategy",
      tag: t.items.global.tag,
      desc: t.items.global.desc,
      image: leadership,
      color: "bg-black",
      text: "text-white",
    }
  ]

  return (
    <section id="projects" className="overflow-x-clip py-24 px-6 md:px-12 bg-black text-white">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-[min(10vw,48px)] md:text-7xl leading-none font-black mb-4 inline-block bg-[#F9FF00] text-black px-4 py-2 font-oswald uppercase">
            {t.title}
          </h2>
          <p className="font-inter text-xl mt-4 font-bold text-white opacity-80 uppercase tracking-widest">{t.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-0 border-[3px] border-white">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group border-[3px] border-white -m-[1.5px] overflow-hidden flex flex-col ${project.color} ${project.text || 'text-black'} ${projects.length % 2 === 1 && idx === projects.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <div className="relative h-[300px] overflow-hidden border-b-[3px] border-white">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.tag}`}
                  width={800}
                  height={800}
                  decoding="async"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-black text-white font-oswald px-3 py-1 text-sm font-bold">
                  {project.tag}
                </div>
              </div>
              <div className="p-8 flex-grow">
                <h3 className="text-4xl font-black mb-4 uppercase font-oswald">{project.title}</h3>
                <p className="font-inter text-lg mb-8 opacity-90 font-medium">
                  {project.desc}
                </p>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-brutal inline-flex items-center gap-2 ${project.color === 'bg-black' ? 'bg-white text-black' : 'bg-black text-white'}`}
                  >
                    {t.case_study} <ExternalLink size={18} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-oswald text-sm font-bold uppercase tracking-widest opacity-60">
                    {t.no_link}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
