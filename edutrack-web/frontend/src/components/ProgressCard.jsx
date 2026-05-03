const ProgressCard = ({ skill, percentage }) => {
  return (
    <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-glass">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Compétence</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{skill}</h3>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Avancement</p>
          <p className="mt-2 text-3xl font-semibold text-white">{percentage}%</p>
        </div>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}

export default ProgressCard
