import { getCourseIndex } from "../data/courses.js";

export default function CoursePage({
  courses,
  currentCourse,
  setCurrentCourseId,
  completed,
  markCompleted,
  navigate
}) {
  const index = getCourseIndex(currentCourse.id);
  const previous = courses[index - 1];
  const next = courses[index + 1];
  const isCompleted = completed.includes(currentCourse.id);

  return (
    <div className="learning-layout">
      <aside className="side-card">
        <h2>课程目录</h2>
        <div className="chapter-list">
          {courses.map((course) => (
            <button
              key={course.id}
              className={`chapter-tab ${course.id === currentCourse.id ? "active" : ""}`}
              onClick={() => setCurrentCourseId(course.id)}
              type="button"
            >
              <span>0{course.order}</span>
              {course.title}
            </button>
          ))}
        </div>
      </aside>

      <article className="content-card">
        <p className="eyebrow">第 {currentCourse.order} 章</p>
        <h1>{currentCourse.title}</h1>

        <section>
          <h2>学习目标</h2>
          <ul className="check-list">
            {currentCourse.goals.map((goal) => <li key={goal}>{goal}</li>)}
          </ul>
        </section>

        <section>
          <h2>知识讲解</h2>
          {currentCourse.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section>
          <h2>代码示例</h2>
          <pre className="code-block"><code>{currentCourse.example}</code></pre>
        </section>

        <section>
          <h2>重点总结</h2>
          <ul className="summary-list">
            {currentCourse.summary.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <div className="button-row">
          <button className="secondary-button" disabled={!previous} onClick={() => previous && setCurrentCourseId(previous.id)} type="button">
            上一节
          </button>
          <button className="primary-button" onClick={() => markCompleted(currentCourse.id)} type="button">
            {isCompleted ? "已完成" : "标记为已完成"}
          </button>
          <button className="secondary-button" disabled={!next} onClick={() => next && setCurrentCourseId(next.id)} type="button">
            下一节
          </button>
          <button className="ghost-button" onClick={() => navigate("playground", currentCourse.id)} type="button">
            去练习
          </button>
        </div>
      </article>
    </div>
  );
}
