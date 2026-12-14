import { useEffect, useState } from "react";

const KEY = "trainer:progress";

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));

    if (saved && Array.isArray(saved.attempts)) {
      return saved;
    }
  } catch (error) {
    console.error("Ошибка загрузки прогресса:", error);
  }

  return { attempts: [] };
}

export function useProgress() {
  const [progress, setProgress] = useState(readProgress);

  // Сохраняем изменения в localStorage
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Ошибка сохранения прогресса:", error);
    }
  }, [progress]);

  // Добавляем попытку, если задание ещё не решено
  // и лимит в три попытки не исчерпан
  function addAttempt(taskId, ok) {
    setProgress((previous) => {
      const taskAttempts = previous.attempts.filter(
        (item) => String(item.taskId) === String(taskId)
      );

      const alreadySolved = taskAttempts.some((item) => item.ok);

      if (alreadySolved || taskAttempts.length >= 3) {
        return previous;
      }

      return {
        ...previous,
        attempts: [
          ...previous.attempts,
          {
            taskId,
            ok,
            at: new Date().toISOString(),
          },
        ],
      };
    });
  }

  function reset() {
    setProgress({ attempts: [] });
  }

  return { progress, addAttempt, reset };
}