import { useEffect, useState } from "react";
import { Routes, Route, useParams, useSearchParams } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Filters from "./components/Filters.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskStats from "./components/TaskStats.jsx";
import Loader from "./components/Loader.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import { useTasks } from "./hooks/useTasks.js";
import { useProgressContext } from "./context/ProgressContext.jsx";
import { makeVariantTask } from "./lib/tasks.js";
import { checkNumeric, checkText } from "./lib/check.js";
import { NavLink } from "react-router-dom";
import "./App.css";

function HomePage({ tasks }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = { subject: searchParams.get("subject") || "", topic: searchParams.get("topic") || "", level: Number(searchParams.get("level") || 0) };
  const setFilters = (update) => {
    const next = typeof update === "function" ? update(filters) : update;
    const query = {};
    if (next.subject) query.subject = next.subject;
    if (next.level) query.level = String(next.level);
    if (next.topic) query.topic = next.topic;
    setSearchParams(query);
  };
  const filteredTasks = tasks.filter(task => (!filters.subject || task.subject === filters.subject) && (!filters.topic || task.topic === filters.topic) && (!filters.level || task.level === filters.level)).sort((a,b) => a.level-b.level || a.id-b.id);
  return <>
    <section className="intro" id="tasks"><p className="eyebrow">Практика по планиметрии</p><h2>Список заданий</h2><p>Выберите задачу, прочитайте условие и проверьте себя. На каждую задачу даётся три попытки.</p></section>
    <Filters tasks={tasks} value={filters} onChange={setFilters} />
    <p className="filter-result">Найдено заданий: {filteredTasks.length} из {tasks.length}</p>
    <TaskList tasks={filteredTasks} />
    <p><NavLink to="/control">Перейти к режиму «Контрольная»</NavLink></p>
  </>;
}

function TaskPage({ tasks }) {
  const { id: routeId } = useParams();
  const id = Number(routeId);
  const task = tasks.find(item => item.id === id);
  if (!task) return <section className="about"><h2>Задача не найдена</h2><p>Задания с номером {id || "—"} нет в банке.</p><NavLink to="/">Вернуться к заданиям</NavLink></section>;
  return <section className="about"><p className="eyebrow">Задание {task.id}</p><h2>{task.title}</h2><p>{task.statement}</p><p>Тема: {task.topic}; уровень: {task.level}</p><NavLink to="/">Ко всем заданиям</NavLink></section>;
}

function ControlPage({ tasks }) {
  const [count, setCount] = useState(5);
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [seconds, setSeconds] = useState(0);
  const [finished, setFinished] = useState(false);
  useEffect(() => { if (!test || finished) return; const timer = setInterval(() => setSeconds(s => s + 1), 1000); return () => clearInterval(timer); }, [test, finished]);
  const start = () => { const selected = [...tasks].sort(() => Math.random() - .5).slice(0, Math.min(count, tasks.length)); setTest(selected); setAnswers({}); setSeconds(0); setFinished(false); };
  const finish = () => setFinished(true);
  const score = test ? test.reduce((sum, task) => { const value = answers[task.id] || ""; const ok = task.answer.type === "text" ? checkText(value, task.answer.value).ok : checkNumeric(value, Number(task.answer.value), task.answer.tolerance ?? 0.01).ok; return sum + Number(ok); }, 0) : 0;
  if (!test) return <section className="about"><h2>Режим «Контрольная»</h2><p>Выберите количество случайных заданий. Подсказки и решения во время контрольной не отображаются.</p><label>Количество задач: <input type="number" min="1" max={tasks.length} value={count} onChange={e => setCount(Math.max(1, Math.min(tasks.length, Number(e.target.value) || 1)))} /></label><p><button onClick={start}>Начать контрольную</button></p></section>;
  if (finished) return <section className="about"><h2>Результат контрольной</h2><p>Верных ответов: {score} из {test.length} ({Math.round(score / test.length * 100)}%).</p><p>Время: {Math.floor(seconds/60)} мин. {seconds%60} сек.</p><button onClick={() => setTest(null)}>Новая контрольная</button></section>;
  return <section className="about"><h2>Контрольная работа</h2><p>Время: {Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</p>{test.map((task,i)=><div className="test-task" key={task.id}><h3>{i+1}. {task.title}</h3><p>{task.statement}</p><label>Ответ <input value={answers[task.id] || ""} onChange={e => setAnswers(a => ({...a,[task.id]:e.target.value}))} /></label></div>)}<button onClick={finish}>Завершить и проверить</button></section>;
}

function AboutPage() { return <section className="about"><h2>О проекте</h2><p>Математический тренажёр предназначен для повторения и проверки знаний по планиметрии.</p><p><b>Класс:</b> основная школа.</p><p><b>Источники:</b> учебные материалы по геометрии и банк задач проекта.</p><p><b>Инструкция:</b> выберите тему и уровень, решите задачу и введите ответ. Результаты сохраняются локально в браузере в localStorage.</p><p><b>Автор:</b> Дашкевич Р.В.</p><p><b>Год:</b> 2026.</p></section>; }
function NotFound() { return <section className="about"><h2>Страница не найдена</h2><p>Проверьте адрес или вернитесь на главную страницу.</p><NavLink to="/">На главную</NavLink></section>; }

function App() {
  const { tasks, loading, error } = useTasks();
  const { progress, reset } = useProgressContext();
  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const [variant, setVariant] = useState(null);
  const exportCsv = () => {
    const rows = [["Задание","Тема","Попыток","Верных"], ...safeTasks.map(t => { const a=(progress.attempts||[]).filter(x=>String(x.taskId)===String(t.id)); return [t.title,t.topic,a.length,a.filter(x=>x.ok).length]; })];
    const csv = "\uFEFF" + rows.map(row => row.map(v => `"${String(v).replaceAll('"','""')}"`).join(";")).join("\n");
    const link=document.createElement("a"); link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})); link.download="results.csv"; link.click(); URL.revokeObjectURL(link.href);
  };
  return <><Header /><main className="app">
    {loading && <Loader />}{!loading && error && <ErrorMessage message={error} />}
    {!loading && !error && <>
      <Routes>
        <Route path="/" element={<><HomePage tasks={safeTasks} /><section className="about"><h2>Генератор индивидуального варианта</h2><button onClick={() => setVariant(makeVariantTask(1000))}>Новый вариант</button>{variant && <div className="test-task"><h3>{variant.title}</h3><p>{variant.statement}</p><p>Подсказка: {variant.hint}</p><p>Ответ для проверки: {variant.answer.value} {variant.answer.unit || ""}</p></div>}</section></>} />
        <Route path="/task/:id" element={<TaskPage tasks={safeTasks} />} />
        <Route path="/stats" element={<><TaskStats tasks={safeTasks} /><div className="about stats-actions"><button onClick={exportCsv}>Экспорт CSV</button><button onClick={() => { if (window.confirm("Сбросить всю статистику?")) reset(); }}>Сбросить статистику</button></div></>} />
        <Route path="/control" element={<ControlPage tasks={safeTasks} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>}
  </main><Footer /></>;
}
export default App;
