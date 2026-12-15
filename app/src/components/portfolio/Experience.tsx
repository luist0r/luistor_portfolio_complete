import React from 'react'
import { useLanguage, translations } from "@/store/language"
import { motion } from "framer-motion"

export const PortfolioExperience = () => {
  const { language } = useLanguage();
  const t = translations[language].experience;

  return (
    <section id="experience" className="overflow-x-clip py-24 px-6 md:px-12 bg-white">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-[min(10vw,48px)] md:text-7xl leading-none font-black mb-4 inline-block bg-black text-white px-4 py-2 font-oswald uppercase">
            {t.title}
          </h2>
          <p className="font-inter text-xl mt-4 font-bold text-black">{t.subtitle}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border-[3px] border-black overflow-x-auto"
        >
          <table className="w-full text-left border-collapse">
            <thead className="bg-black text-white font-oswald uppercase text-xl">
              <tr>
                <th className="p-6 border-r-[3px] border-black">{t.table.role}</th>
                <th className="p-6 border-r-[3px] border-black">{t.table.company}</th>
                <th className="p-6 border-r-[3px] border-black">{t.table.period}</th>
                <th className="p-6">{t.table.location}</th>
              </tr>
            </thead>
            <tbody className="font-inter">
              {t.jobs.map((exp, idx) => (
                <React.Fragment key={idx}>
                  <tr className="border-t-[3px] border-black hover:bg-[#F9FF00] transition-colors">
                    <td className="p-6 border-r-[3px] border-black font-bold text-lg">{exp.role}</td>
                    <td className="p-6 border-r-[3px] border-black font-bold">{exp.company}</td>
                    <td className="p-6 border-r-[3px] border-black whitespace-nowrap">{exp.period}</td>
                    <td className="p-6">{exp.location}</td>
                  </tr>
                  <tr className="border-t-[3px] border-black bg-white">
                    <td colSpan={4} className="p-8 text-lg leading-relaxed text-gray-700 font-medium">
                      <div className="flex gap-4">
                        <div className="w-2 bg-[#FF0004]"></div>
                        <div>{exp.desc}</div>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12"
        >
          <h3 className="text-3xl font-black mb-6 font-oswald uppercase">{t.ventures_title}</h3>
          <div className="grid md:grid-cols-3 border-[3px] border-black">
            {t.ventures.map((v, idx) => (
              <div key={idx} className="p-6 border-b-[3px] md:border-b-0 md:border-r-[3px] last:border-0 border-black hover:bg-[#F9FF00] transition-colors">
                <div className="font-oswald text-sm font-bold uppercase tracking-widest text-[#FF0004]">{v.period}</div>
                <div className="font-oswald text-2xl font-black uppercase mt-2">{v.company}</div>
                <div className="font-inter font-bold mt-1">{v.role}</div>
                <p className="font-inter text-gray-700 mt-3 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 mt-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-[3px] border-black p-8 bg-white"
          >
            <h3 className="text-3xl font-black mb-4 font-oswald uppercase">{t.education}</h3>
            <ul className="space-y-4 font-inter font-bold">
              {t.education_items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-[3px] border-black p-8 bg-[#FF0004] text-white"
          >
            <h3 className="text-3xl font-black mb-4 font-oswald uppercase">{t.competencies}</h3>
            <div className="flex flex-wrap gap-2">
              {t.competency_items.map((skill, i) => (
                <span key={i} className="border-[3px] border-black bg-white text-black px-3 py-1 font-oswald font-bold uppercase text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
