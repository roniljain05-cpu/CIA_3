const summaryStarts = [
  'Impact-driven professional with a record of turning complex requirements into clear, measurable outcomes.',
  'Strategic builder combining technical fluency, crisp communication, and customer-centered execution.',
  'Modern operator skilled at translating ambiguity into polished products, scalable processes, and team momentum.',
];

const skillMap = {
  engineer: ['TypeScript', 'System Design', 'API Development', 'Performance Tuning'],
  designer: ['Design Systems', 'User Research', 'Figma', 'Interaction Design'],
  product: ['Roadmapping', 'A/B Testing', 'Stakeholder Management', 'Analytics'],
  data: ['SQL', 'Python', 'Dashboards', 'Experimentation'],
  marketing: ['Lifecycle Strategy', 'SEO', 'Campaign Analytics', 'Positioning'],
};

export function generateSummary(resume) {
  const role = resume.personal.role || 'professional';
  const skills = resume.skills.slice(0, 3).join(', ') || 'cross-functional execution';
  return `${summaryStarts[Math.floor(Math.random() * summaryStarts.length)]} Brings deep experience as a ${role}, with strengths in ${skills}, and a bias for elegant work that ships.`;
}

export function suggestSkills(resume) {
  const text = `${resume.personal.role} ${resume.summary}`.toLowerCase();
  const suggestions = Object.entries(skillMap)
    .filter(([key]) => text.includes(key))
    .flatMap(([, values]) => values);

  const fallback = ['Leadership', 'Automation', 'Customer Discovery', 'Presentation Design'];
  return [...new Set([...(suggestions.length ? suggestions : fallback), ...resume.skills])].slice(0, 10);
}

export function getSmartTips(resume) {
  const tips = [];
  if (resume.summary.length < 120) tips.push('Expand your summary with a measurable outcome or domain specialty.');
  if (resume.skills.length < 8) tips.push('Add 8-12 focused skills to improve scanability.');
  if (!resume.personal.website) tips.push('Add a portfolio or personal website for stronger credibility.');
  if (!resume.experience.some((item) => /\d|%/.test(item.detail))) tips.push('Include metrics in at least one experience bullet.');
  return tips.length ? tips : ['Strong structure. Fine-tune each bullet for role-specific keywords before applying.'];
}
