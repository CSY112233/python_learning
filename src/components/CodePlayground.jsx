import { useEffect, useMemo, useState } from "react";

function normalize(code) {
  return code.replace(/\s+/g, " ").trim();
}

function checkExercise(code, exercise) {
  const normalized = normalize(code);
  const missing = exercise.requiredKeywords.filter((keyword) => !normalized.includes(keyword));
  if (missing.length > 0) {
    return {
      type: "error",
      title: "未通过",
      message: `还缺少关键内容：${missing.join("、")}。`
    };
  }
  if ((normalized.includes("if") || normalized.includes("for") || normalized.includes("while") || normalized.includes("def")) && !code.includes("    ")) {
    return {
      type: "warn",
      title: "建议修改",
      message: "结构关键词已经出现，但请检查代码块缩进是否正确。"
    };
  }
  return {
    type: "success",
    title: "通过",
    message: "核心关键词和结构都匹配，可以继续完成测验。"
  };
}

export default function CodePlayground({ courses, currentCourse, setCurrentCourseId }) {
  const exercise = currentCourse.exercise;
  const [code, setCode] = useState(exercise.starterCode);
  const [output, setOutput] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setCode(exercise.starterCode);
    setOutput("");
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
  }, [exercise]);

  const canSimulate = useMemo(() => {
    return exercise.requiredKeywords.some((keyword) => normalize(code).includes(keyword));
  }, [code, exercise.requiredKeywords]);

  function runCode() {
    if (canSimulate) {
      setOutput(exercise.simulatedOutput);
    } else {
      setOutput("模拟运行提示：代码还缺少题目要求的关键结构，请先补全后再运行。");
    }
  }

  function checkAnswer() {
    setFeedback(checkExercise(code, exercise));
  }

  return (
    <div className="learning-layout">
      <aside className="side-card">
        <h2>练习章节</h2>
        <div className="chapter-list">
          {courses.map((course) => (
            <button
              key={course.id}
              className={`chapter-tab ${course.id === currentCourse.id ? "active" : ""}`}
              onClick={() => setCurrentCourseId(course.id)}
              type="button"
            >
              <span>0{course.order}</span>
              {course.exercise.title}
            </button>
          ))}
        </div>
      </aside>

      <section className="content-card">
        <p className="eyebrow">代码练习</p>
        <h1>{exercise.title}</h1>
        <p>{exercise.description}</p>

        <textarea
          className="code-editor"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          spellCheck="false"
          aria-label="Python 代码编辑框"
        />

        <div className="button-row">
          <button className="primary-button" onClick={runCode} type="button">运行代码</button>
          <button className="secondary-button" onClick={checkAnswer} type="button">检查答案</button>
          <button className="ghost-button" onClick={() => setShowHint((value) => !value)} type="button">提示</button>
          <button className="ghost-button" onClick={() => setShowSolution((value) => !value)} type="button">参考答案</button>
        </div>

        {feedback && (
          <div className={`feedback ${feedback.type}`}>
            <strong>{feedback.title}</strong>
            <span>{feedback.message}</span>
          </div>
        )}

        <div className="output-grid">
          <div>
            <h2>输出区域</h2>
            <pre className="code-block output"><code>{output || "点击“运行代码”查看模拟输出。"}</code></pre>
          </div>
          <div>
            {showHint && (
              <div className="note-box">
                <strong>提示</strong>
                <p>{exercise.hint}</p>
              </div>
            )}
            {showSolution && (
              <div className="note-box">
                <strong>参考答案</strong>
                <pre><code>{exercise.solution}</code></pre>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
