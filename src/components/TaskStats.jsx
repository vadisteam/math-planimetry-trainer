
import { useMemo } from "react";
import { useProgressContext } from "../context/ProgressContext.jsx";
import ProgressBar from "./ProgressBar.jsx";
import Panel from "./Panel.jsx";

import {
  topicsOf,
  countByTopic,
  averageLevel,
  report
} from "../lib/tasks.js";

const EMPTY_TASKS = [];
const EMPTY_ATTEMPTS = [];

function TaskStats({ tasks = EMPTY_TASKS }) {
  const { progress } = useProgressContext();

  const safeTasks = Array.isArray(tasks) ? tasks : EMPTY_TASKS;
  const attempts = Array.isArray(progress?.attempts)
    ? progress.attempts
    : EMPTY_ATTEMPTS;

  const topics = useMemo(
    () => topicsOf(safeTasks),
    [safeTasks]
  );

  const topicCounts = useMemo(
    () => countByTopic(safeTasks),
    [safeTasks]
  );

  const average = useMemo(
    () => averageLevel(safeTasks),
    [safeTasks]
  );

  const solvedIds = useMemo(
    () =>
      new Set(
        attempts
          .filter((attempt) => attempt.ok)
          .map((attempt) => String(attempt.taskId))
      ),
    [attempts]
  );

  const solvedTasks = useMemo(
    () =>
      safeTasks.filter((task) =>
        solvedIds.has(String(task.id))
      ),
    [safeTasks, solvedIds]
  );

  const accuracy = useMemo(() => {
    const correctAttempts = attempts.filter(
      (attempt) => attempt.ok
    ).length;

    return attempts.length
      ? Math.round((correctAttempts / attempts.length) * 100)
      : 0;
  }, [attempts]);

  const topicRows = useMemo(
    () =>
      topics.map((topic) => {
        const topicTasks = safeTasks.filter(
          (task) => task.topic === topic
        );

        const topicAttempts = attempts.filter((attempt) =>
          topicTasks.some((task) => String(task.id) === String(attempt.taskId))
        );
        const correct = topicAttempts.filter((attempt) => attempt.ok).length;
        const percent = topicAttempts.length
          ? Math.round((correct / topicAttempts.length) * 100)
          : 0;
        const solved = topicTasks.filter((task) => solvedIds.has(String(task.id))).length;

        return { topic, solved, total: topicCounts[topic], attempts: topicAttempts.length, correct, percent };
      }),
    [topics, safeTasks, solvedIds, topicCounts, attempts]
  );

  const reportText = useMemo(
    () => report(safeTasks),
    [safeTasks]
  );

  if (!Array.isArray(tasks)) {
    return (
      <p className="error-message" role="alert">
        Не удалось построить статистику: неверный формат данных.
      </p>
    );
  }

  return (
    <>
      <section className="stats" aria-labelledby="stats-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Краткая сводка</p>
            <h2 id="stats-title">Тренажёр в цифрах</h2>
          </div>

          <span className="stats__total">
            {safeTasks.length} заданий
          </span>
        </div>

        <div className="stats__grid">
          <article className="stat-card">
            <span className="stat-card__value">
              {solvedTasks.length}
            </span>
            <span className="stat-card__label">
              решённых заданий
            </span>
          </article>

          <article className="stat-card">
            <span className="stat-card__value">
              {attempts.length}
            </span>
            <span className="stat-card__label">
              всего попыток
            </span>
          </article>

          <article className="stat-card">
            <span className="stat-card__value">{accuracy}%</span>
            <span className="stat-card__label">
              правильных ответов
            </span>
          </article>

          <article className="stat-card">
            <span className="stat-card__value">
              {average.toLocaleString("ru-RU")}
            </span>
            <span className="stat-card__label">
              средний уровень сложности
            </span>
          </article>
        </div>

        <ProgressBar
          value={solvedTasks.length}
          max={safeTasks.length}
          label="Выполнение заданий"
        />

        <Panel title="Отчёт по темам">
          <details className="report-details">
            <summary>Текстовый отчёт по темам</summary>
            <pre>{reportText}</pre>
          </details>
        </Panel>
      </section>

      <section className="results" id="stats">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Твои достижения</p>
            <h2>Мои результаты</h2>
          </div>
        </div>

        <h3>Прогресс по темам</h3>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Тема</th>
                <th>Решено</th>
                <th>Попыток</th>
                <th>Верных</th>
                <th>Доля верных</th>
              </tr>
            </thead>

            <tbody>
              {topicRows.map((row) => (
                <tr key={row.topic}>
                  <td>{row.topic}</td>
                  <td>{row.solved} / {row.total}</td>
                  <td>{row.attempts}</td>
                  <td>{row.correct}</td>
                  <td>{row.percent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Выполненные задания</h3>

        {solvedTasks.length === 0 ? (
          <p className="empty-state">
            Пока нет выполненных заданий. Реши задачу,
            чтобы она появилась здесь.
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>№</th>
                  <th>Название</th>
                  <th>Тема</th>
                  <th>Результат</th>
                </tr>
              </thead>

              <tbody>
                {solvedTasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.id}</td>
                    <td>{task.title}</td>
                    <td>{task.topic}</td>
                    <td className="result-success">Решено</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export default TaskStats;
