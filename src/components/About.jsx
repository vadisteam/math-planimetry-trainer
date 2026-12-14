
function About() {
  return (
    <section className="about" id="about">
      <p className="eyebrow">Информация</p>
      <h2>О проекте</h2>

      <nav className="about__contents" aria-label="Содержание страницы">
        <a href="#purpose">Назначение</a>
        <a href="#sources">Источники</a>
        <a href="#model">Интерактивная модель</a>
        <a href="#feedback">Обратная связь</a>
      </nav>

      <section id="purpose">
        <h3>Назначение проекта</h3>
        <p>
          Тренажёр по планиметрии предназначен для изучения и повторения
          основных геометрических понятий, формул и способов решения задач.
          Он помогает самостоятельно проверить знания и закрепить материал.
        </p>
      </section>

      <section id="sources">
        <h3>Источники</h3>
        <p>Дополнительные материалы по геометрии:</p>
        <p>
          <a
            href="https://ru.khanacademy.org/math/geometry"
            target="_blank"
            rel="noreferrer"
          >
            Khan Academy — геометрия
          </a>
        </p>
      </section>

      <section id="model">
        <h3>Интерактивная модель PhET</h3>
        <p>
          Интерактивная модель помогает наглядно познакомиться с понятием площади.
        </p>
        <div className="about__model">
          <iframe
            title="Интерактивная модель площади PhET"
            src="https://phet.colorado.edu/sims/html/area-model-introduction/latest/area-model-introduction_ru.html"
            allowFullScreen
          />
        </div>
      </section>

      <section id="feedback">
        <h3>Обратная связь</h3>
        <p>
          По вопросам и предложениям можно связаться с автором проекта.
        </p>
        <a href="mailto:example@example.com">Написать автору</a>
      </section>
    </section>
  );
}

export default About;
