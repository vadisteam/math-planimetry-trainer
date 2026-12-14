
import { useMemo, useState, useCallback } from "react";
import { filterTasks, sortedTasks } from "../lib/tasks.js";

const INITIAL_FILTERS = {
  subject: "",
  topic: "",
  level: 0
};

export function useFilteredTasks(tasks = []) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const filteredTasks = useMemo(
    () => sortedTasks(filterTasks(tasks, filters)),
    [tasks, filters]
  );

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  return {
    filters,
    setFilters,
    resetFilters,
    filteredTasks
  };
}
