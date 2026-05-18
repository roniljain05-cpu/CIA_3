import { useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Download, Save } from 'lucide-react';
import { motion } from 'framer-motion';
import { AiPanel, Field, ImageUpload, RepeatingSection, TagInput, TextArea } from '../components/FormControls.jsx';
import { ProgressSteps } from '../components/ProgressSteps.jsx';
import { Button } from '../components/Button.jsx';
import { CinematicBackdrop } from '../components/CinematicBackdrop.jsx';
import { ResumePreview } from '../templates/ResumePreview.jsx';
import { defaultResume, emptyItem, templates } from '../utils/resumeData.js';
import { downloadResumePdf } from '../utils/pdf.js';
import { generateSummary, getSmartTips, suggestSkills } from '../utils/ai.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const fieldGroups = {
  education: [
    { name: 'school', label: 'School' },
    { name: 'degree', label: 'Degree' },
    { name: 'period', label: 'Period' },
    { name: 'detail', label: 'Detail', area: true },
  ],
  experience: [
    { name: 'company', label: 'Company' },
    { name: 'role', label: 'Role' },
    { name: 'period', label: 'Period' },
    { name: 'detail', label: 'Impact', area: true },
  ],
  projects: [
    { name: 'name', label: 'Project' },
    { name: 'link', label: 'Link' },
    { name: 'detail', label: 'Detail', area: true },
  ],
};

export function BuilderPage() {
  const [resume, setResume] = useLocalStorage('novacv-resume', defaultResume);
  const [template, setTemplate] = useLocalStorage('novacv-template', 'modern');
  const [step, setStep] = useState(0);
  const previewRef = useRef(null);
  useForm({ defaultValues: resume });

  const tips = useMemo(() => getSmartTips(resume), [resume]);

  const update = (path, value) => {
    setResume((current) => {
      const next = structuredClone(current);
      const keys = path.split('.');
      let target = next;
      keys.slice(0, -1).forEach((key) => {
        target = target[key];
      });
      target[keys.at(-1)] = value;
      return next;
    });
  };

  const updateListItem = (section, index, field, value) => {
    setResume((current) => ({
      ...current,
      [section]: current[section].map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const addItem = (section) => setResume((current) => ({ ...current, [section]: [...current[section], emptyItem[section]] }));
  const removeItem = (section, index) => setResume((current) => ({ ...current, [section]: current[section].filter((_, i) => i !== index) }));

  const applySummary = () => update('summary', generateSummary(resume));
  const applySkills = () => setResume((current) => ({ ...current, skills: suggestSkills(current) }));

  return (
    <section id="builder" className="aurora-bg relative min-h-screen overflow-hidden px-4 pb-8 pt-28 text-white">
      <CinematicBackdrop variant="builder" />
      <div className="relative z-10 mx-auto mb-6 flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Resume Builder Dashboard</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight md:text-5xl">Edit live. Export beautifully.</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setResume(defaultResume)}><Save className="h-4 w-4" /> Load demo</Button>
          <Button onClick={() => downloadResumePdf(previewRef.current, `${resume.personal.name || 'resume'}-resume.pdf`)}>
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.aside
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="glass max-h-[calc(100vh-8rem)] overflow-y-auto rounded-[2rem] p-5 no-scrollbar"
        >
          <ProgressSteps step={step} onStep={setStep} />
          <div className="mt-6 space-y-6">
            {step === 0 && (
              <>
                <ImageUpload value={resume.personal.image} onChange={(value) => update('personal.image', value)} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {['name', 'role', 'email', 'phone', 'location', 'website', 'linkedin', 'github'].map((field) => (
                    <Field key={field} label={field} value={resume.personal[field]} onChange={(value) => update(`personal.${field}`, value)} />
                  ))}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <TextArea label="Professional summary" value={resume.summary} onChange={(value) => update('summary', value)} rows={5} />
                <TagInput label="Skills" values={resume.skills} onChange={(value) => update('skills', value)} />
                <TagInput label="Certifications" values={resume.certifications} onChange={(value) => update('certifications', value)} />
                <TagInput label="Social Links" values={resume.socials} onChange={(value) => update('socials', value)} />
              </>
            )}

            {step === 2 && (
              <>
                <RepeatingSection title="Experience" items={resume.experience} fields={fieldGroups.experience} onChange={(i, f, v) => updateListItem('experience', i, f, v)} onAdd={() => addItem('experience')} onRemove={(i) => removeItem('experience', i)} />
                <RepeatingSection title="Projects" items={resume.projects} fields={fieldGroups.projects} onChange={(i, f, v) => updateListItem('projects', i, f, v)} onAdd={() => addItem('projects')} onRemove={(i) => removeItem('projects', i)} />
                <RepeatingSection title="Education" items={resume.education} fields={fieldGroups.education} onChange={(i, f, v) => updateListItem('education', i, f, v)} onAdd={() => addItem('education')} onRemove={(i) => removeItem('education', i)} />
              </>
            )}

            {step === 3 && (
              <div className="grid gap-3">
                {templates.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTemplate(item.id)}
                    className={`rounded-3xl border p-5 text-left transition ${template === item.id ? 'border-cyan-300 bg-cyan-300/10' : 'border-white/10 bg-white/[0.03]'}`}
                  >
                    <p className="text-lg font-bold text-white">{item.label} Template</p>
                    <p className="mt-1 text-sm text-slate-400">Animated switching with a clean, ATS-friendly layout.</p>
                  </button>
                ))}
              </div>
            )}

            <AiPanel tips={tips} onSummary={applySummary} onSkills={applySkills} />
          </div>
        </motion.aside>

        <motion.main
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass rounded-[2rem] p-3 md:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-300">Live preview</p>
            <div className="flex gap-2">
              {templates.map((item) => (
                <button key={item.id} onClick={() => setTemplate(item.id)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${template === item.id ? 'bg-white text-slate-950' : 'bg-white/10 text-white'}`}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="max-h-[calc(100vh-13rem)] overflow-auto rounded-[1.5rem] bg-slate-950/40 p-3 no-scrollbar md:p-6">
            <ResumePreview resume={resume} template={template} previewRef={previewRef} />
          </div>
        </motion.main>
      </div>
    </section>
  );
}
