"use strict";

// Банк задач по планиметрии.
export const TASKS = [
  {
    id: 1,
    subject: "math",
    topic: "Прямоугольник",
    level: 1,
    title: "Площадь прямоугольника",
    statement: "Найдите площадь прямоугольника со сторонами 8 см и 5 см.",
    answer: { value: 40, unit: "см²", tolerance: 0.01 },
    hint: "Площадь прямоугольника равна произведению его сторон.",
    solution: "S = 8 · 5 = 40 см²",
    image: "img/rectangle.png"
  },
  {
    id: 2,
    subject: "math",
    topic: "Прямоугольник",
    level: 2,
    title: "Периметр прямоугольника",
    statement: "Найдите периметр прямоугольника со сторонами 9 см и 4 см.",
    answer: { value: 26, unit: "см", tolerance: 0.01 },
    hint: "Периметр равен удвоенной сумме соседних сторон.",
    solution: "P = 2 · (9 + 4) = 26 см"
  },
  {
    id: 3,
    subject: "math",
    topic: "Треугольник",
    level: 1,
    title: "Площадь треугольника",
    statement: "Основание треугольника равно 10 см, высота к нему — 6 см. Найдите площадь.",
    answer: { value: 30, unit: "см²", tolerance: 0.01 },
    hint: "Площадь треугольника равна половине произведения основания на высоту.",
    solution: "S = 10 · 6 / 2 = 30 см²",
    image: "img/triangle.png"
  },
  {
    id: 4,
    subject: "math",
    topic: "Треугольник",
    level: 2,
    title: "Периметр равнобедренного треугольника",
    statement: "Боковые стороны равнобедренного треугольника равны 7 см, а основание — 6 см. Найдите периметр.",
    answer: { value: 20, unit: "см", tolerance: 0.01 },
    hint: "Сложите длины всех трёх сторон.",
    solution: "P = 7 + 7 + 6 = 20 см"
  },
  {
    id: 5,
    subject: "math",
    topic: "Окружность",
    level: 2,
    title: "Длина окружности",
    statement: "Найдите длину окружности радиусом 4 см. Используйте π ≈ 3,14159.",
    answer: { value: 25.1327, unit: "см", tolerance: 0.01 },
    hint: "Длина окружности вычисляется по формуле C = 2πr.",
    solution: "C = 2 · 3,14159 · 4 ≈ 25,13 см",
    image: "img/circle.png"
  },
  {
    id: 6,
    subject: "math",
    topic: "Окружность",
    level: 3,
    title: "Площадь круга",
    statement: "Найдите площадь круга радиусом 3 см. Используйте π ≈ 3,14159.",
    answer: { value: 28.2743, unit: "см²", tolerance: 0.01 },
    hint: "Площадь круга равна π, умноженной на квадрат радиуса.",
    solution: "S = 3,14159 · 3² ≈ 28,27 см²"
  },
  {
    id: 7,
    subject: "math",
    topic: "Параллелограмм",
    level: 2,
    title: "Площадь параллелограмма",
    statement: "Основание параллелограмма равно 9 см, высота — 4 см. Найдите площадь.",
    answer: { value: 36, unit: "см²", tolerance: 0.01 },
    hint: "Площадь параллелограмма равна произведению основания на высоту.",
    solution: "S = 9 · 4 = 36 см²"
  },
  {
    id: 8,
    subject: "math",
    topic: "Параллелограмм",
    level: 3,
    title: "Периметр параллелограмма",
    statement: "Стороны параллелограмма равны 8 см и 5 см. Найдите его периметр.",
    answer: { value: 26, unit: "см", tolerance: 0.01 },
    hint: "Противоположные стороны параллелограмма равны.",
    solution: "P = 2 · (8 + 5) = 26 см"
  },
  {
    id: 9,
    subject: "math",
    topic: "Трапеция",
    level: 1,
    title: "Площадь трапеции",
    statement: "Основания трапеции равны 6 см и 10 см, высота — 4 см. Найдите площадь.",
    answer: { value: 32, unit: "см²", tolerance: 0.01 },
    hint: "Площадь трапеции равна полусумме оснований, умноженной на высоту.",
    solution: "S = (6 + 10) · 4 / 2 = 32 см²"
  },
  {
    id: 10,
    subject: "math",
    topic: "Трапеция",
    level: 3,
    title: "Периметр равнобедренной трапеции",
    statement: "Основания равнобедренной трапеции равны 10 см и 6 см, боковые стороны — по 5 см. Найдите периметр.",
    answer: { value: 26, unit: "см", tolerance: 0.01 },
    hint: "Периметр — сумма длин всех сторон.",
    solution: "P = 10 + 6 + 5 + 5 = 26 см"
  },
  {
    id: 11,
    subject: "math",
    topic: "Сравнение площадей",
    level: 1,
    title: "Сравнение площадей фигур",
    statement: "Площадь квадрата равна 36 см², площадь прямоугольника — 32 см². Какая фигура имеет большую площадь? Ответьте словом.",
    answer: { type: "text", value: "квадрат" },
    hint: "Сравните числа 36 и 32.",
    solution: "36 > 32, поэтому большую площадь имеет квадрат."
  },
  {
    id: 12,
    subject: "math",
    topic: "Сравнение площадей",
    level: 3,
    title: "Сравнение площадей треугольников",
    statement: "Площадь первого треугольника равна 24 см², второго — 30 см². Какая площадь больше? Ответьте словом: первая или вторая.",
    answer: { type: "text", value: "вторая" },
    hint: "Сравните значения площадей.",
    solution: "30 > 24, поэтому больше площадь второго треугольника."
  }
];

/** Отбор задач по предмету, теме и уровню. */
function filterTasks(tasks, {
  subject = "",
  topic = "",
  level = 0
} = {}) {
  return tasks.filter((task) => {
    return (!subject || task.subject === subject) &&
      (!topic || task.topic === topic) &&
      (!level || task.level === level);
  });
}

/** Список тем без повторов, отсортированный по алфавиту. */
function topicsOf(tasks) {
  return [...new Set(tasks.map(({ topic }) => topic))]
    .sort((a, b) => a.localeCompare(b, "ru"));
}

/** Количество задач по каждой теме. */
function countByTopic(tasks) {
  return tasks.reduce((counts, { topic }) => {
    counts[topic] = (counts[topic] || 0) + 1;
    return counts;
  }, {});
}

/** Средний уровень сложности с округлением до одного знака. */
function averageLevel(tasks) {
  if (tasks.length === 0) {
    return 0;
  }

  const sum = tasks.reduce((total, { level }) => total + level, 0);
  return Math.round((sum / tasks.length) * 10) / 10;
}

/** Задачи, отсортированные по уровню, затем по идентификатору. */
function sortedTasks(tasks) {
  return [...tasks].sort((a, b) => {
    return a.level - b.level || a.id - b.id;
  });
}

/** Строка отчёта для учителя. */
function report(tasks) {
  const topics = topicsOf(tasks);

  return topics.map((topic) => {
    const topicTasks = filterTasks(tasks, { topic });
    const average = averageLevel(topicTasks);

    return `${topic}: ${topicTasks.length} задач, средний уровень ${average}`;
  }).join("\n");
}

/** Поиск задачи по идентификатору. */
function findTaskById(tasks, id) {
  return tasks.find((task) => task.id === id);
}

/** Проверка структуры банка. */

function validateTasks(tasks) {
  if (!Array.isArray(tasks)) return false;

  return tasks.every((task) => {
    if (!task || typeof task !== "object") return false;

    return (
      Number.isInteger(task.id) &&
      typeof task.subject === "string" &&
      task.subject.trim() !== "" &&
      typeof task.topic === "string" &&
      task.topic.trim() !== "" &&
      [1, 2, 3].includes(task.level) &&
      typeof task.title === "string" &&
      task.title.trim() !== "" &&
      typeof task.statement === "string" &&
      task.statement.trim() !== "" &&
      task.answer &&
      typeof task.answer === "object" &&
      (typeof task.answer.value === "number" ||
        typeof task.answer.value === "string") &&
      typeof task.hint === "string" &&
      typeof task.solution === "string"
    );
  });
}

// Генератор случайного целого числа в заданном диапазоне.
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Создаёт случайную задачу по планиметрии. */
function makeVariantTask(id) {
  const type = randInt(1, 4);

  if (type === 1) {
    const a = randInt(3, 20);
    const b = randInt(3, 20);

    return {
      id,
      subject: "math",
      topic: "Прямоугольник",
      level: 1,
      title: "Площадь прямоугольника (вариант)",
      statement: `Найдите площадь прямоугольника со сторонами ${a} см и ${b} см.`,
      answer: { value: a * b, unit: "см²", tolerance: 0.01 },
      hint: "S = a · b",
      solution: `S = ${a} · ${b} = ${a * b} см²`,
      image: "img/rectangle.png"
    };
  }

  if (type === 2) {
    const base = randInt(4, 20);
    const height = randInt(2, 15);
    const value = base * height / 2;

    return {
      id,
      subject: "math",
      topic: "Треугольник",
      level: 2,
      title: "Площадь треугольника (вариант)",
      statement: `Основание треугольника равно ${base} см, высота — ${height} см. Найдите площадь.`,
      answer: { value, unit: "см²", tolerance: 0.01 },
      hint: "S = a · h / 2",
      solution: `S = ${base} · ${height} / 2 = ${value} см²`,
      image: "img/triangle.png"
    };
  }

  if (type === 3) {
    const a = randInt(4, 15);
    const h = randInt(2, 12);
    const b = randInt(4, 15);
    const value = (a + b) * h / 2;

    return {
      id,
      subject: "math",
      topic: "Трапеция",
      level: 3,
      title: "Площадь трапеции (вариант)",
      statement: `Основания трапеции равны ${a} см и ${b} см, высота — ${h} см. Найдите площадь.`,
      answer: { value, unit: "см²", tolerance: 0.01 },
      hint: "S = (a + b) · h / 2",
      solution: `S = (${a} + ${b}) · ${h} / 2 = ${value} см²`
    };
  }

  const radius = randInt(2, 12);
  const value = Math.PI * radius * radius;

  return {
    id,
    subject: "math",
    topic: "Окружность",
    level: 2,
    title: "Площадь круга (вариант)",
    statement: `Найдите площадь круга радиусом ${radius} см. Используйте π ≈ 3,14159.`,
    answer: {
      value: Number(value.toFixed(3)),
      unit: "см²",
      tolerance: 0.01
    },
    hint: "S = π · r²",
    solution: `S = 3,14159 · ${radius}² ≈ ${value.toFixed(2)} см²`,
    image: "img/circle.png"
  };
}

/** Генерирует заданное количество вариантов без одинаковых условий. */
function generateUniqueVariants(count = 25, firstId = 100) {
  const variants = [];
  const usedStatements = new Set();

  while (variants.length < count) {
    const id = firstId + variants.length;
    const task = makeVariantTask(id);

    if (!usedStatements.has(task.statement)) {
      usedStatements.add(task.statement);
      variants.push(task);
    }
  }

  return variants;
}

export {
  filterTasks,
  topicsOf,
  countByTopic,
  averageLevel,
  sortedTasks,
  report,
  findTaskById,
  validateTasks,
  makeVariantTask,
  generateUniqueVariants
};