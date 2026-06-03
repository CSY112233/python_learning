import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import CoursePage from "./components/CoursePage.jsx";
import CodePlayground from "./components/CodePlayground.jsx";
import QuizPage from "./components/QuizPage.jsx";
import ProgressPage from "./components/ProgressPage.jsx";
import { courses } from "./data/courses.js";

const completedKey = "python-platform-completed";
const scoresKey = "python-platform-quiz-scores";
const lastCourseKey = "python-platform-last-course";

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState("home");
  const [currentCourseId, setCurrentCourseId] = useState(
    localStorage.getItem(lastCourseKey) || courses[0].id
  );
  const [completed, setCompleted] = useState(() => readJson(completedKey, []));
  const [quizScores, setQuizScores] = useState(() => readJson(scoresKey, {}));

  const currentCourse = useMemo(
    () => courses.find((course) => course.id === currentCourseId) || courses[0],
    [currentCourseId]
  );

  function navigate(nextPage, courseId = currentCourseId) {
    setPage(nextPage);
    if (courseId) {
      setCurrentCourseId(courseId);
      localStorage.setItem(lastCourseKey, courseId);
    }
  }

  function markCompleted(courseId) {
    setCompleted((previous) => {
      const next = previous.includes(courseId) ? previous : [...previous, courseId];
      localStorage.setItem(completedKey, JSON.stringify(next));
      localStorage.setItem(lastCourseKey, courseId);
      return next;
    });
  }

  function saveQuizScore(courseId, score) {
    setQuizScores((previous) => {
      const best = Math.max(previous[courseId] || 0, score);
      const next = { ...previous, [courseId]: best };
      localStorage.setItem(scoresKey, JSON.stringify(next));
      return next;
    });
  }

  function resetProgress() {
    const confirmed = window.confirm("确定要重置所有学习进度和测验分数吗？");
    if (!confirmed) return;
    localStorage.removeItem(completedKey);
    localStorage.removeItem(scoresKey);
    localStorage.removeItem(lastCourseKey);
    setCompleted([]);
    setQuizScores({});
    setCurrentCourseId(courses[0].id);
    setPage("home");
  }

  const pageProps = {
    courses,
    currentCourse,
    currentCourseId,
    setCurrentCourseId: (courseId) => {
      setCurrentCourseId(courseId);
      localStorage.setItem(lastCourseKey, courseId);
    },
    completed,
    quizScores,
    navigate,
    markCompleted,
    saveQuizScore,
    resetProgress
  };

  return (
    <div className="app-shell">
      <Header currentPage={page} onNavigate={navigate} />
      <main className="page-container">
        {page === "home" && <Home {...pageProps} />}
        {page === "course" && <CoursePage {...pageProps} />}
        {page === "playground" && <CodePlayground {...pageProps} />}
        {page === "quiz" && <QuizPage {...pageProps} />}
        {page === "progress" && <ProgressPage {...pageProps} />}
      </main>
    </div>
  );
}
