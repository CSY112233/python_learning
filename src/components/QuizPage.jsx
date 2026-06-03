import { useEffect, useState } from "react";

export default function QuizPage({ courses, currentCourse, setCurrentCourseId, quizScores, saveQuizScore }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const questions = currentCourse.quiz;

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [currentCourse.id]);

  const correctCount = questions.reduce((count, question) => {
    return answers[question.id] === question.answer ? count + 1 : count;
  }, 0);
  const score = Math.round((correctCount / questions.length) * 100);

  function submitQuiz() {
    if (Object.keys(answers).length < questions.length) {
      window.alert("请先完成所有题目。");
      return;
    }
    setSubmitted(true);
    saveQuizScore(currentCourse.id, score);
  }

  return (
    <div className="learning-layout">
      <aside className="side-card">
        <h2>测验章节</h2>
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

      <section className="content-card">
        <p className="eyebrow">章节测验</p>
        <h1>{currentCourse.title}</h1>
        <p>历史最高分：{quizScores[currentCourse.id] ?? 0}</p>

        <div className="quiz-list">
          {questions.map((question, questionIndex) => {
            const selected = answers[question.id];
            const isCorrect = selected === question.answer;
            return (
              <article className="quiz-card" key={question.id}>
                <h2>{questionIndex + 1}. {question.question}</h2>
                <div className="option-list">
                  {question.options.map((option, optionIndex) => (
                    <label
                      className={`option-item ${selected === optionIndex ? "selected" : ""}`}
                      key={option}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        checked={selected === optionIndex}
                        onChange={() => setAnswers((previous) => ({ ...previous, [question.id]: optionIndex }))}
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {submitted && (
                  <div className={`feedback ${isCorrect ? "success" : "error"}`}>
                    <strong>{isCorrect ? "正确" : "错误"}</strong>
                    <span>{question.explanation}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="button-row">
          <button className="primary-button" onClick={submitQuiz} type="button">提交答案</button>
          <button className="secondary-button" onClick={() => { setAnswers({}); setSubmitted(false); }} type="button">重新作答</button>
        </div>

        {submitted && (
          <div className="score-banner">
            本次得分 <strong>{score}</strong>，答对 {correctCount} / {questions.length} 题。
          </div>
        )}
      </section>
    </div>
  );
}
