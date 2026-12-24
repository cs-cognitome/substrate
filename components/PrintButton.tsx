"use client";

export default function PrintButton() {
  return (
    <button onClick={() => window.print()} className="btn btn-solid print:hidden">
      SAVE_AS_PDF
    </button>
  );
}
