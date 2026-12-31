"use client";

export default function ConfirmButton({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <button
      className="ml-2 border border-line px-3 py-1.5 text-[13px] text-destructive"
      onClick={(e) => {
        if (!window.confirm(question)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
