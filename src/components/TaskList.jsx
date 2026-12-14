
import TaskCard from "./TaskCard.jsx";

function TaskList({ tasks = [] }) {
  if (!Array.isArray(tasks)) {
    return (
      <p className="error-message" role="alert">
        Не удалось отобразить список: данные заданий имеют неверный формат.
      </p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="status-message">
        По выбранным фильтрам заданий нет.
      </p>
    );
  }

  return (
    <section className="task-list" aria-label="Список заданий">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </section>
  );
}

export default TaskList;
