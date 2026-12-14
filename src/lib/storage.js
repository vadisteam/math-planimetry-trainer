"use strict";

const STORE_KEY = "trainer:progress";

/**
 * Загружает сохранённые данные.
 * При повреждённом JSON или недоступном хранилище возвращает пустое состояние.
 */
export function loadProgress() {
  const emptyProgress = {
    attempts: [],
    theme: "light",
    filters: {
      subject: "",
      topic: "",
      level: "",
      search: ""
    }
  };

  try {
    const raw = localStorage.getItem(STORE_KEY);

    if (!raw) {
      return emptyProgress;
    }

    const data = JSON.parse(raw);

    if (!data || typeof data !== "object") {
      return emptyProgress;
    }

    return {
      attempts: Array.isArray(data.attempts) ? data.attempts : [],
      theme: data.theme === "dark" ? "dark" : "light",
      filters: {
        subject: String(data.filters?.subject ?? ""),
        topic: String(data.filters?.topic ?? ""),
        level: String(data.filters?.level ?? ""),
        search: String(data.filters?.search ?? "")
      }
    };
  } catch (error) {
    console.error("Не удалось загрузить прогресс:", error);
    return emptyProgress;
  }
}

/**
 * Сохраняет состояние тренажёра.
 */
function saveProgress(progress) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error("Не удалось сохранить прогресс:", error);
    return false;
  }
}

/**
 * Добавляет попытку решения и сохраняет её.
 */
function registerAttempt(progress, taskId, ok) {
  progress.attempts.push({
    taskId,
    ok: Boolean(ok),
    at: new Date().toISOString()
  });

  saveProgress(progress);
}

/**
 * Подсчитывает попытки и список решённых задач.
 */
function summarize(progress) {
  const solvedIds = new Set(
    progress.attempts
      .filter(attempt => attempt.ok)
      .map(attempt => attempt.taskId)
  );

  return {
    totalAttempts: progress.attempts.length,
    solvedIds
  };
}

export {
  saveProgress,
  registerAttempt,
  summarize
};