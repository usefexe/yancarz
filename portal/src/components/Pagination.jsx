import React from 'react';

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  onNextPage,
  onPrevPage
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      <div className="flex items-center gap-2">
        <button
          onClick={onPrevPage}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined text-[20px]">
            keyboard_arrow_left
          </span>
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(
          (page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`h-10 min-w-10 rounded-xl px-3 font-bold ${
                currentPage === page
                  ? "bg-primary text-white"
                  : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              }`}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={onNextPage}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined text-[20px]">
            keyboard_arrow_right
          </span>
        </button>
      </div>
    </div>
  );
}
