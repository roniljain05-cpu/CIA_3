import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, Phone, Star, Globe } from 'lucide-react';

function Contact({ icon: Icon, children }) {
  if (!children) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-600">
      <Icon className="h-3 w-3" /> {children}
    </span>
  );
}

function Section({ title, children, corporate }) {
  return (
    <section className="mt-5">
      <h3 className={`mb-2 text-[11px] font-black uppercase tracking-[0.24em] ${corporate ? 'text-blue-800' : 'text-violet-700'}`}>{title}</h3>
      {children}
    </section>
  );
}

function Entry({ title, subtitle, period, detail }) {
  return (
    <div className="mb-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold text-slate-950">{title}</p>
          <p className="text-xs font-semibold text-slate-600">{subtitle}</p>
        </div>
        <p className="shrink-0 text-[10px] font-semibold text-slate-500">{period}</p>
      </div>
      <p className="mt-1 text-xs leading-5 text-slate-600">{detail}</p>
    </div>
  );
}

function ResumeBody({ resume, corporate = false }) {
  return (
    <>
      <Section title="Profile" corporate={corporate}>
        <p className="text-xs leading-5 text-slate-700">{resume.summary}</p>
      </Section>
      <Section title="Skills" corporate={corporate}>
        <div className="flex flex-wrap gap-1.5">
          {resume.skills.filter(Boolean).map((skill) => (
            <span key={skill} className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${corporate ? 'bg-blue-50 text-blue-900' : 'bg-violet-50 text-violet-800'}`}>{skill}</span>
          ))}
        </div>
      </Section>
      <Section title="Experience" corporate={corporate}>
        {resume.experience.map((item, index) => (
          <Entry key={index} title={item.role} subtitle={item.company} period={item.period} detail={item.detail} />
        ))}
      </Section>
      <Section title="Projects" corporate={corporate}>
        {resume.projects.map((item, index) => (
          <Entry key={index} title={item.name} subtitle={item.link} detail={item.detail} />
        ))}
      </Section>
      <Section title="Education" corporate={corporate}>
        {resume.education.map((item, index) => (
          <Entry key={index} title={item.degree} subtitle={item.school} period={item.period} detail={item.detail} />
        ))}
      </Section>
      <Section title="Certifications" corporate={corporate}>
        <ul className="grid gap-1 text-xs text-slate-700">
          {resume.certifications.filter(Boolean).map((item) => <li key={item}>• {item}</li>)}
        </ul>
      </Section>
    </>
  );
}

function Header({ resume, corporate = false, minimal = false }) {
  const headerClass = corporate
    ? 'rounded-[1.75rem] bg-gradient-to-br from-blue-700 to-slate-900 p-6 text-white'
    : 'rounded-[1.75rem] bg-gradient-to-br from-violetPrime to-cyanPrime p-6 text-white';
  return (
    <header className={minimal ? 'border-b border-slate-200 pb-5' : headerClass}>
      <div className="flex items-center gap-4">
        {resume.personal.image ? (
          <img src={resume.personal.image} alt="" className="h-20 w-20 rounded-3xl object-cover" />
        ) : (
          <div className={`grid h-20 w-20 place-items-center rounded-3xl ${minimal ? 'bg-slate-100 text-slate-950' : 'bg-white/20 text-white'}`}>
            <Star className="h-8 w-8" />
          </div>
        )}
        <div>
          <h2 className={`text-3xl font-black tracking-tight ${minimal ? 'text-slate-950' : 'text-white'}`}>{resume.personal.name}</h2>
          <p className={`mt-1 text-sm font-semibold ${minimal ? 'text-violet-700' : 'text-white/85'}`}>{resume.personal.role}</p>
        </div>
      </div>
      <div className={`mt-4 flex flex-wrap gap-3 ${minimal ? 'text-slate-600' : 'text-white/85'}`}>
        <Contact icon={Mail}>{resume.personal.email}</Contact>
        <Contact icon={Phone}>{resume.personal.phone}</Contact>
        <Contact icon={MapPin}>{resume.personal.location}</Contact>
        <Contact icon={Globe}>{resume.personal.website}</Contact>
      </div>
    </header>
  );
}

function ModernTemplate({ resume }) {
  return (
    <div className="resume-paper min-h-[980px] w-full rounded-[2rem] p-7">
      <Header resume={resume} />
      <ResumeBody resume={resume} />
    </div>
  );
}

function MinimalTemplate({ resume }) {
  return (
    <div className="resume-paper min-h-[980px] w-full rounded-[2rem] p-8">
      <Header resume={resume} minimal />
      <ResumeBody resume={resume} />
    </div>
  );
}

function CorporateTemplate({ resume }) {
  return (
    <div className="resume-paper min-h-[980px] w-full rounded-[2rem] border-t-[10px] border-blue-800 p-8">
      <Header resume={resume} corporate />
      <ResumeBody resume={resume} corporate />
    </div>
  );
}

const templateMap = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  corporate: CorporateTemplate,
};

export function ResumePreview({ resume, template, previewRef }) {
  const Template = templateMap[template] || ModernTemplate;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={template}
        ref={previewRef}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -18, scale: 0.98 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="mx-auto w-full max-w-[760px]"
      >
        <Template resume={resume} />
      </motion.div>
    </AnimatePresence>
  );
}
