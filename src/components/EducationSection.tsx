import { motion } from "framer-motion";
import { Award, Calendar, MapPin, ArrowDown, CheckCircle } from "lucide-react";

const education = [
  {
    title: "B.Tech Computer Science & Engineering",
    university: "Lovely Professional University",
    location: "Phagwara, Punjab",
    year: "2023 - Present",
    grade: "6.59 CGPA",
    isCurrent: true,
  },
  {
    title: "Higher Secondary Certificate (MPC)",
    university: "Viswa Sai Junior College",
    location: "Andhra Pradesh, India",
    year: "2021",
    grade: "96.1%",
    isCurrent: false,
  },
  {
    title: "Secondary School Certificate",
    university: "Infant Jesus English Medium School",
    location: "Andhra Pradesh, India",
    year: "2019",
    grade: "97%",
    isCurrent: false,
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-24 bg-gradient-to-b from-slate-950 to-slate-980">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6 px-8 py-3 bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl shadow-xl max-w-max mx-auto">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full" />
            <span className="text-blue-400 text-xs font-mono uppercase tracking-wider font-semibold">EDUCATION JOURNEY</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Academic Timeline
          </h2>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            Professional educational progression with verified achievements
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 lg:left-80 top-0 bottom-0 w-px lg:w-1.5 bg-gradient-to-b from-slate-700 via-blue-500/60 to-teal-500 rounded-full shadow-glow-blue/30 hidden xl:block" />

          <div className="space-y-16 xl:space-y-20">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="flex items-center gap-8 xl:gap-12">
                  <div className="flex-shrink-0 w-16 h-16 xl:w-20 xl:h-20 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-4 border-slate-800/50 shadow-2xl backdrop-blur-xl flex items-center justify-center group-hover:border-blue-500 group-hover:shadow-glow-blue/50 transition-all duration-500 hover:scale-110 hover:rotate-3">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-teal-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative">
                      <Award className="w-8 h-8 xl:w-10 xl:h-10 text-slate-300 group-hover:text-blue-400 transition-all duration-300" />
                      {edu.isCurrent && (
                        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-lg">
                          <CheckCircle className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 max-w-xl bg-slate-900/70 backdrop-blur-xl border border-slate-800/60 rounded-2xl p-6 lg:p-8 hover:border-blue-500/70 hover:shadow-glow-blue/40 group-hover:shadow-2xl transition-all duration-500">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-start">
                      <div>
                        <h3 className="text-lg lg:text-xl font-bold text-white mb-1.5 leading-tight">
                          {edu.title}
                        </h3>
                        <p className="text-blue-400 font-semibold text-base">
                          {edu.university}
                        </p>
                      </div>

                      <div className="lg:col-span-1 text-right lg:text-left">
                        <div className="text-xl lg:text-2xl font-black bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent mb-1">
                          {edu.grade}
                        </div>
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                          {edu.year}
                        </div>
                      </div>

                      <div className="lg:col-span-1">
                        <div className="flex items-center gap-1.5 text-xs bg-slate-800/50 border border-slate-700 px-3 py-1.5 rounded-lg font-medium text-slate-300 hover:bg-slate-700 hover:border-slate-600 transition-all">
                          <MapPin className="w-3.5 h-3.5 text-blue-400" />
                          {edu.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {index < education.length - 1 && (
                  <div className="flex justify-center mt-10 xl:mt-14">
                    <div className="flex items-center gap-2.5">
                      <div className="w-1.5 h-16 xl:h-20 bg-gradient-to-b from-slate-700 via-blue-500/50 to-teal-400 rounded-full shadow-glow-blue/20" />
                      <ArrowDown className="w-5 h-5 xl:w-6 xl:h-6 text-slate-500 group-hover:text-blue-400 transition-colors relative" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-14 pt-10 border-t border-slate-800/50">
            <div className="flex items-center gap-3 bg-slate-900/70 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 border-2 border-slate-700 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-0.5">
                  Foundation Complete
                </h4>
                <p className="text-xs text-slate-400">
                  Strong academic base established
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;

