import { useEffect, useState } from "react";
import { validateTasks } from "../lib/tasks.js";

export function useTasks(url = `${import.meta.env.BASE_URL}data/tasks.json`) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!data || !Array.isArray(data.tasks) || !validateTasks(data.tasks)) {
          throw new Error("Некорректный формат банка заданий");
        }
        if (!cancelled) setTasks(data.tasks);
      } catch (e) {
        console.error("Ошибка загрузки заданий:", e);
        if (!cancelled) setError("Не удалось загрузить банк заданий. Проверьте файл tasks.json.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [url]);

  return { tasks, loading, error };
}
