export default function ProgressPage({ courses, completed, quizScores, navigate, resetProgress }) {
  const completedCount = completed.length;
  const percent = Math.round((completedCount / courses.length) * 100);
  const nextCourse = courses.find((course) => !completed.includes(course.id)) || courses[0];

  return (
    <div className="progress-page">
      <section className="content-card">
        <p className="eyebrow">学习统计</p>
        <h1>学习进度</h1>
        <div className="progress-summary">
          <div>
            <span className="stat-label">总体完成率</span>
            <strong>{percent}%</strong>
          </div>
          <div>
            <span className="stat-label">已完成章节</span>
            <strong>{completedCount} / {courses.length}</strong>
          </div>
        </div>
        <div className="progress-track large">
          <span style={{ width: `${percent}%` }} />
        </div>
        <div className="button-row">
          <button className="primary-button" onClick={() => navigate("course", nextCourse.id)} type="button">
            继续学习
          </button>
          <button className="danger-button" onClick={resetProgress} type="button">
            重置进度
          </button>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>章节完成情况</h2>
          <p>课程完成状态和测验最高分会自动保存在浏览器本地。</p>
        </div>
        <div className="progress-list">
          {courses.map((course) => (
            <article className="progress-item" key={course.id}>
              <div>
                <span className="chapter-number">0{course.order}</span>
                <h3>{course.title}</h3>
              </div>
              <span className={completed.includes(course.id) ? "status done" : "status"}>
                {completed.includes(course.id) ? "已完成" : "未完成"}
              </span>
              <strong>最高分 {quizScores[course.id] ?? 0}</strong>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
