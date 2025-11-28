export default function ProgressBar({ label, progress }) {
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <div className="w-full bg-es-muted-dark h-4 rounded-lg overflow-hidden">
        <div className="h-4 rounded-lg bg-rainbow-gradient" style={{width:`${progress}%`}}></div>
      </div>
    </div>
  );
}
