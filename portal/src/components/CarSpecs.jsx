import React from 'react';

export default function CarSpecs({ specs, carId }) {
  if (!specs || specs.length === 0) return null;

  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      {specs.map((s, idx) => (
        <div
          key={`${carId}-spec-${idx}`}
          className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800"
        >
          <div className="flex items-center gap-3">
            <span
              className={`material-symbols-outlined ${s.highlight ? "text-primary" : "text-slate-500"
                }`}
            >
              {s.icon}
            </span>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {s.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
