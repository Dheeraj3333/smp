export function ShowreelMeta() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-6 text-xs font-mono border-t border-[#0A0A0A]/10 text-[#77756D]">
      <div className="flex items-center gap-3">
        <span className="inline-block size-2 rounded-full bg-[#C8FF3D]" />
        <span className="font-bold uppercase tracking-wider">
          SMP / SHOWREEL 2026
        </span>
      </div>

      <div className="flex items-center gap-6">
        <span>RUNTIME: 01:45</span>
        <span>SOUND: 24-BIT MASTER</span>
        <span>FORMAT: 4K ANAMORPHIC</span>
      </div>
    </div>
  );
}
