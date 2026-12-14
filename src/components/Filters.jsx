
import { useMemo, useCallback } from "react";

const INITIAL_FILTERS = {
  subject: "",
  topic: "",
  level: 0
};

function Filters({ tasks = [], value = {}, onChange }) {
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const currentFilters = {
    subject: value.subject ?? "",
    topic: value.topic ?? "",
    level: value.level ?? 0
  };

  const subjects = useMemo(
    () => [
      ...new Set(
        safeTasks.map((task) => task.subject).filter(Boolean)
      )
    ],
    [safeTasks]
  );

  const topics = useMemo(
    () =>
      [
        ...new Set(
          safeTasks.map((task) => task.topic).filter(Boolean)
        )
      ].sort((a, b) => a.localeCompare(b, "ru")),
    [safeTasks]
  );

  const updateFilter = useCallback(
    (name, newValue) => {
      if (typeof onChange !== "function") return;

      onChange((previous) => ({
        ...previous,
        [name]: newValue
      }));
    },
    [onChange]
  );

  const resetFilters = useCallback(() => {
    if (typeof onChange !== "function") return;

    onChange({ ...INITIAL_FILTERS });
  }, [onChange]);

  if (typeof onChange !== "function") {
    return (
      <p className="error-message" role="alert">
        Не удалось отобразить фильтры: не задан обработчик изменения.
      </p>
    );
  }

  return (
    <section className="filters" aria-label="Фильтры заданий">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Настрой поиск</p>
          <h2>Фильтры заданий</h2>
        </div>
      </div>

      <div className="filters__grid">
        <label>
          Предмет
          <select
            value={currentFilters.subject}
            onChange={(event) =>
              updateFilter("subject", event.target.value)
            }
          >
            <option value="">Все предметы</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject === "math" ? "Математика" : subject}
              </option>
            ))}
          </select>
        </label>

        <label>
          Тема
          <select
            value={currentFilters.topic}
            onChange={(event) =>
              updateFilter("topic", event.target.value)
            }
          >
            <option value="">Все темы</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </label>

        <label>
          Уровень сложности
          <select
            value={currentFilters.level}
            onChange={(event) =>
              updateFilter("level", Number(event.target.value))
            }
          >
            <option value={0}>Все уровни</option>
            <option value={1}>Уровень 1</option>
            <option value={2}>Уровень 2</option>
            <option value={3}>Уровень 3</option>
          </select>
        </label>

        <button
          type="button"
          className="filters__reset"
          onClick={resetFilters}
        >
          Сбросить фильтры
        </button>
      </div>
    </section>
  );
}

export default Filters;
