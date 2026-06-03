const navItems = [
  { id: "home", label: "首页" },
  { id: "course", label: "课程" },
  { id: "playground", label: "练习" },
  { id: "quiz", label: "测验" },
  { id: "progress", label: "进度" }
];

export default function Header({ currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand" onClick={() => onNavigate("home")} type="button">
          <span className="brand-mark">Py</span>
          <span>Python 互动学习平台</span>
        </button>
        <nav className="nav-list" aria-label="主导航">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-button ${currentPage === item.id ? "active" : ""}`}
              onClick={() => onNavigate(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
