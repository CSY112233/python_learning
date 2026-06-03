export default function Home({ courses, completed, quizScores, navigate }) {
  const completedCount = completed.length;
  const percent = Math.round((completedCount / courses.length) * 100);

  return (
    <section className="home-grid">
      <div className="hero-panel">
        <p className="eyebrow">零基础 Python 入门</p>
        <h1>Python 互动学习平台</h1>
        <p className="hero-copy">从零开始，用交互方式学习 Python。</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => navigate("course")} type="button">
            开始学习
          </button>
          <button className="secondary-button" onClick={() => navigate("progress")} type="button">
            查看进度
          </button>
        </div>
      </div>

      <aside className="stat-card">
        <span className="stat-label">学习进度</span>
        <strong>{completedCount} / {courses.length} 章</strong>
        <div className="progress-track">
          <span style={{ width: `${percent}%` }} />
        </div>
        <p>当前完成率 {percent}%</p>
      </aside>

      <section className="section-block wide">
        <div className="section-heading">
          <h2>学习路径</h2>
          <p>每章包含课程、练习和测验，适合按顺序完成。</p>
        </div>
        <div className="path-grid">
          {courses.map((course) => (
            <article className="path-card" key={course.id}>
              <span className="chapter-number">0{course.order}</span>
              <h3>{course.title}</h3>
              <p>{course.goals[0]}</p>
              <div className="card-footer">
                <span className={completed.includes(course.id) ? "status done" : "status"}>
                  {completed.includes(course.id) ? "已完成" : "待学习"}
                </span>
                <span>最高分 {quizScores[course.id] ?? 0}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
