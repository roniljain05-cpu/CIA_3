const steps = ['Profile', 'Content', 'Experience', 'Templates'];

export function ProgressSteps({ step, onStep }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {steps.map((label, index) => (
        <button key={label} onClick={() => onStep(index)} className="text-left">
          <div className={`h-1.5 rounded-full ${index <= step ? 'bg-gradient-to-r from-violetPrime to-cyanPrime' : 'bg-white/10'}`} />
          <p className={`mt-2 text-[11px] font-semibold ${index === step ? 'text-white' : 'text-slate-500'}`}>{label}</p>
        </button>
      ))}
    </div>
  );
}
