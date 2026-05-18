import { ImagePlus, Plus, Trash2, Wand2 } from 'lucide-react';
import { Button } from './Button.jsx';

export function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</span>
      <input
        type={type}
        value={value || ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:bg-white/[0.07]"
      />
    </label>
  );
}

export function TextArea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</span>
      <textarea
        value={value || ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:bg-white/[0.07]"
      />
    </label>
  );
}

export function TagInput({ label, values, onChange }) {
  const addTag = () => onChange([...values, '']);
  const updateTag = (index, value) => onChange(values.map((item, i) => (i === index ? value : item)));
  const removeTag = (index) => onChange(values.filter((_, i) => i !== index));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</span>
        <button onClick={addTag} className="text-xs font-semibold text-cyan-300">Add</button>
      </div>
      <div className="space-y-2">
        {values.map((item, index) => (
          <div key={`${label}-${index}`} className="flex gap-2">
            <input
              value={item}
              onChange={(event) => updateTag(index, event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-cyan-300/60"
            />
            <button onClick={() => removeTag(index)} className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 text-slate-400 hover:text-white">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RepeatingSection({ title, items, fields, onChange, onAdd, onRemove }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <button onClick={onAdd} className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300">
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>
      {items.map((item, index) => (
        <div key={`${title}-${index}`} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
          <div className="mb-4 flex justify-between">
            <p className="text-sm font-semibold text-slate-300">{title} {index + 1}</p>
            <button onClick={() => onRemove(index)} className="text-slate-500 hover:text-white">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className={field.area ? 'sm:col-span-2' : ''}>
                {field.area ? (
                  <TextArea label={field.label} value={item[field.name]} onChange={(value) => onChange(index, field.name, value)} rows={3} />
                ) : (
                  <Field label={field.label} value={item[field.name]} onChange={(value) => onChange(index, field.name, value)} />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function AiPanel({ tips, onSummary, onSkills }) {
  return (
    <div className="glass-soft rounded-3xl p-5">
      <div className="mb-4 flex items-center gap-2">
        <Wand2 className="h-5 w-5 text-cyan-300" />
        <h3 className="font-bold text-white">AI Copilot</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={onSummary} className="px-4 py-2 text-xs">Generate summary</Button>
        <Button onClick={onSkills} variant="secondary" className="px-4 py-2 text-xs">Suggest skills</Button>
      </div>
      <div className="mt-4 space-y-2">
        {tips.map((tip) => (
          <p key={tip} className="rounded-2xl border border-cyan-300/15 bg-cyan-300/5 p-3 text-xs leading-5 text-slate-300">{tip}</p>
        ))}
      </div>
    </div>
  );
}

export function ImageUpload({ value, onChange }) {
  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <label className="flex cursor-pointer items-center gap-4 rounded-3xl border border-dashed border-white/15 bg-white/[0.03] p-4">
      <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white/10">
        {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-6 w-6 text-cyan-300" />}
      </div>
      <div>
        <p className="text-sm font-semibold text-white">Upload profile image</p>
        <p className="text-xs text-slate-400">PNG or JPG, saved locally in this browser.</p>
      </div>
      <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
    </label>
  );
}
