import React from 'react';

export default function AgencyBadge({ agency, agencyLogo }) {
  if (!agency) return null;
  
  return (
    <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 dark:bg-slate-800">
      <img
        alt="Agency Logo"
        className="h-4 w-4 rounded-sm"
        src={agencyLogo || "https://placehold.co/32x32/64748b/ffffff/png?text=A"}
      />
      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">
        {agency}
      </span>
    </div>
  );
}
