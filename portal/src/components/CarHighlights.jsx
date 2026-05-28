import React from 'react';

export default function CarHighlights({ title, highlights }) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <div className="mt-6">
      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
        {title}
      </h2>

      <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
        {highlights.map((h) => (
          <li key={h} className="flex items-start gap-2">
            <span className="material-symbols-outlined mt-[1px] text-primary">
              check_circle
            </span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
