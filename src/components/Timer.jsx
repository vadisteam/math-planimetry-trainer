
import { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) {
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    // Очищаем интервал при остановке или размонтировании
    return () => clearInterval(intervalId);
  }, [running]);

  function resetTimer() {
    setRunning(false);
    setSeconds(0);
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime = [
    String(minutes).padStart(2, "0"),
    String(remainingSeconds).padStart(2, "0")
  ].join(":");

  return (
    <section className="timer">
      <div className="timer__info">
        <p className="eyebrow">Время практики</p>
        <h2>Таймер</h2>
      </div>

      <div className="timer__display" aria-live="off">
        {formattedTime}
      </div>

      <div className="timer__controls">
        <button
          type="button"
          onClick={() => setRunning((previous) => !previous)}
        >
          {running ? "Пауза" : "Старт"}
        </button>

        <button
          type="button"
          className="timer__reset"
          onClick={resetTimer}
        >
          Сбросить
        </button>
      </div>

      <p className="timer__status">
        {running ? "Таймер запущен" : "Таймер остановлен"}
      </p>
    </section>
  );
}

export default Timer;
