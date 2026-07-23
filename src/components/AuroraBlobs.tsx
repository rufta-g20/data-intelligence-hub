"use client";

export default function AuroraBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div
        className="aurora-blob w-[500px] h-[500px] bg-violet-600/10"
        style={{ top: "10%", left: "5%", animation: "aurora 12s ease-in-out infinite" }}
      />
      <div
        className="aurora-blob w-[400px] h-[400px] bg-indigo-600/10"
        style={{ bottom: "20%", right: "10%", animation: "aurora-slow 18s ease-in-out infinite" }}
      />
      <div
        className="aurora-blob w-[300px] h-[300px] bg-purple-600/8"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "aurora 15s ease-in-out infinite 2s" }}
      />
    </div>
  );
}