import { Link } from "react-router-dom";

import { useState } from "react";
import { checkNumeric, checkText } from "../lib/check.js";
import { useProgressContext } from "../context/ProgressContext.jsx";

function TaskCard({ task }) {
  const { progress, addAttempt } = useProgressContext();
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);

  // Получаем попытки из сохранённого прогресса
  const taskAttempts = (progress?.attempts || []).filter(
    (item) => String(item.taskId) === String(task.id)
  );

  const attempts = taskAttempts.length;
  const solved = taskAttempts.some((item) => item.ok);
  const exhausted = !solved && attempts >= 3;

  // Блокировка после правильного ответа или трёх попыток
  const locked = solved || exhausted;

  // Цвет карточки определяется сохранённым прогрессом
  const wrong =
    !solved &&
    (exhausted ||
      (result && !result.ok && result.reason !== "not-a-number"));

  function handleSubmit(event) {
    event.preventDefault();

    if (locked || !answer.trim()) {
      return;
    }

    const res =
      task.answer.type === "text"
        ? checkText(answer, task.answer.value)
        : checkNumeric(
            answer,
            Number(task.answer.value),
            task.answer.tolerance ?? 0.01
          );

    if (res.reason === "not-a-number") {
      setResult(res);
      return;
    }

    setResult(res);
    addAttempt(task.id, res.ok);
  }

  return (
    <article
      className={`task-card ${solved ? "correct" : wrong ? "wrong" : ""}`}
    >
      <div className="task-card__topline">
        <Link className="task-card__number" to={`/task/${task.id}`}>
          Задание {String(task.id).padStart(2, "0")} · открыть
        </Link>

        <span className={`level level--${task.level}`}>
          Уровень {task.level}
        </span>
      </div>

      <div className="task-card__content">
        <div className="task-card__text">
          <p className="task-card__topic">{task.topic}</p>
          <h3>{task.title}</h3>
          <p className="task-card__statement">{task.statement}</p>

          {task.answer.unit && (
            <p className="task-card__unit">
              Единица ответа: {task.answer.unit}
            </p>
          )}
        </div>

        {task.image && (
          <div className="task-card__image-wrap">
            <img
                  className="task-card__image"
                  src={`${import.meta.env.BASE_URL}${task.image.replace(/^\/+/, "")}`}
                  alt={`Иллюстрация: ${task.topic}`}
                  loading="lazy"
/>
          </div>
        )}
      </div>

      <form className="answer-form" onSubmit={handleSubmit}>
        <label htmlFor={`ans-${task.id}`}>
          Ответ{task.answer.unit ? `, ${task.answer.unit}` : ""}
        </label>

        <input
          id={`ans-${task.id}`}
          type="text"
          inputMode={task.answer.type === "text" ? "text" : "decimal"}
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            setResult(null);
          }}
          disabled={locked}
          required
        />

        <button type="submit" disabled={locked}>
          {solved
            ? "Решено"
            : exhausted
              ? "Попытки закончились"
              : "Проверить"}
        </button>
      </form>

      {result && (
        <p
          className={`answer-feedback ${
            result.reason === "not-a-number"
              ? "answer-feedback--error"
              : result.ok
                ? "answer-feedback--success"
                : "answer-feedback--error"
          }`}
          role="status"
          aria-live="polite"
        >
          {result.reason === "not-a-number"
            ? "Введите корректное число."
            : result.ok
              ? "Верно! Задание выполнено."
              : attempts + 1 >= 3
                ? "Попытки закончились. Посмотрите разбор решения."
                : `Неверно. Осталось попыток: ${3 - attempts - 1}.`}
        </p>
      )}

      <p className="attempt-counter">
        Использовано попыток: {attempts} из 3
      </p>

      {solved && (
        <p className="answer-feedback answer-feedback--success">
          Это задание уже решено. Ответ сохранён.
        </p>
      )}

      {exhausted && (
        <p className="answer-feedback answer-feedback--error">
          Попытки закончились. Посмотрите разбор решения.
        </p>
      )}

      <div className="task-card__details">
        <details>
          <summary>Подсказка</summary>
          <p>{task.hint}</p>
        </details>

        {locked && (
          <details open>
            <summary>Разбор решения</summary>
            <p>{task.solution}</p>
          </details>
        )}
      </div>
    </article>
  );
}

export default TaskCard;
