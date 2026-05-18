import { Activity, ArrowRight, Bot, Download, FileText, LayoutTemplate, Play, Sparkles, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/Button.jsx';
import { BlurText } from '../components/BlurText.jsx';
import { CinematicBackdrop } from '../components/CinematicBackdrop.jsx';
import { HeroHandsBackdrop } from '../components/HeroHandsBackdrop.jsx';
import { SectionTitle } from '../components/SectionTitle.jsx';

const features = [
  {
    icon: FileText,
    title: 'AI Tailoring',
    tags: ['ATS-Ready', 'Keyword Match', 'Role-Specific', 'One Click'],
    text: 'Paste any role direction and AI reshapes your resume around the right language, skills, and outcomes without sounding robotic.',
  },
  {
    icon: LayoutTemplate,
    title: 'Smart Format',
    tags: ['Templates', 'PDF Export', 'Live Preview', 'Clean Fonts'],
    text: 'Automatically structure experience into recruiter-preferred layouts with modern, minimal, and corporate templates.',
  },
  {
    icon: Activity,
    title: 'Score & Fix',
    tags: ['Match Score', 'Gap Analysis', 'Impact Words', 'Instant Fix'],
    text: 'Real-time guidance highlights weak sections and helps rewrite bullets into clear, measurable impact statements.',
  },
];

export function LandingPage({ onStart }) {
  return (
    <>
      <section className="aurora-bg relative min-h-screen overflow-hidden px-4 pt-32 text-white">
        <HeroHandsBackdrop />
        <div className="relative z-10 mx-auto flex max-w-7xl items-start justify-center pb-20 pt-8">
          <motion.div className="max-w-5xl text-center" initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <div className="glass mx-auto mb-7 inline-flex items-center gap-2 rounded-full p-1 pr-4 text-sm text-white/85">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-black">New</span>
              <Sparkles className="h-4 w-4 text-cyan-200" /> AI Job Match Engine is now live
            </div>
            <BlurText
              text="Land Your Dream Job Faster with AI"
              className="mx-auto max-w-5xl font-heading text-[3.7rem] italic leading-[0.82] tracking-[-0.055em] text-white md:text-7xl lg:text-[6.3rem]"
            />
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-8 text-white/70 md:text-lg">
              Our AI analyzes your experience and crafts recruiter-optimized resumes in seconds, tailored per role, ATS-ready, and polished enough to feel handcrafted.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button onClick={onStart}>Build My Resume <ArrowRight className="h-4 w-4" /></Button>
              <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white">
                <Play className="h-4 w-4 fill-current" /> See It in Action
              </button>
            </div>
            <div className="mx-auto mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
              {[
                ['47 Sec', 'Average Resume Built'],
                ['3.2M+', 'Interviews Landed'],
                ['100%', 'Local Autosave'],
              ].map(([value, label]) => (
                <div key={label} className="glass rounded-[1.35rem] px-4 py-5 text-center">
                  <p className="font-heading text-4xl italic leading-none tracking-[-0.04em] text-white">{value}</p>
                  <p className="mt-2 text-xs font-light text-white/55">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="aurora-bg relative overflow-hidden px-4 py-24">
        <CinematicBackdrop variant="builder" />
        <div className="relative z-10">
        <SectionTitle
          eyebrow="Features"
          title="Résumé reimagined"
          text="A premium resume workspace with cinematic polish, practical AI guidance, live editing, template switching, and export-ready output."
        />
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass flex min-h-[350px] flex-col rounded-[1.4rem] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="glass grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div className="flex max-w-[70%] flex-wrap justify-end gap-1.5">
                  {feature.tags.map((tag) => (
                    <span key={tag} className="glass rounded-full px-3 py-1 text-[11px] text-white/80">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex-1" />
              <h3 className="font-heading text-4xl italic leading-none tracking-[-0.04em] text-white">{feature.title}</h3>
              <p className="mt-4 max-w-[32ch] text-sm font-light leading-6 text-white/70">{feature.text}</p>
            </motion.article>
          ))}
        </div>
        </div>
      </section>

      <section id="templates" className="aurora-bg relative overflow-hidden px-4 pb-24">
        <CinematicBackdrop variant="builder" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-2xl md:flex-row md:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">Ready</p>
            <h2 className="mt-2 font-heading text-5xl italic leading-none tracking-[-0.04em] text-white md:text-6xl">Start with a smart template. Finish with a stronger story.</h2>
          </div>
          <Button onClick={onStart}>Open builder <Zap className="h-4 w-4" /></Button>
        </div>
      </section>
    </>
  );
}
