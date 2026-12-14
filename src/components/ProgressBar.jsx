function ProgressBar({ value = 0, max = 100, label = "Прогресс" }) {
  const safeMax = max > 0 ? max : 1;
  const safeValue = Math.min(safeMax, Math.max(0, value));
  const percent = Math.round((safeValue / safeMax) * 100);

  return (
    <section className="stats-progress" aria-label={label}>
      <div className="stats-progress__top">
        <div>
          <p className="stats-progress__eyebrow">Общий результат</p>
          <h3 className="stats-progress__title">{label}</h3>
        </div>
        <div className="stats-progress__percent">{percent}%</div>
      </div>

      <progress className="stats-progress__native" value={safeValue} max={safeMax} aria-label={label} />

      <div className="stats-progress__bottom">
        <span>Выполнено заданий</span>
        <strong>{safeValue} из {max}</strong>
      </div>
    </section>
  );
}

export default ProgressBar;
