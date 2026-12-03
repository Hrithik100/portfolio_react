import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode } from "../../redux/features/themeSlice";

const links = [
  ["about", "About"],
  ["services", "Services"],
  ["portfolio", "Portfolio"],
  ["contact", "Contact"],
];

const Header = () => {
  const dispatch = useDispatch();
  const dark = useSelector((s) => s.darkMode.value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`site-header${stuck ? " is-stuck" : ""}`}>
      <div className="wrap header-row">
        <a href="#about" className="brand" aria-label="Hrithik, back to top">
          <span className="brand-mark">H</span>
          <span>
            <strong>Hrithik</strong>
            <small>Portfolio</small>
          </span>
        </a>

        <nav className={`nav${open ? " is-open" : ""}`} aria-label="Main" onClick={() => setOpen(false)}>
          <ul onClick={(e) => e.stopPropagation()}>
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-tools">
          <button
            className="icon-btn"
            onClick={() => dispatch(toggleDarkMode())}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            <i className={dark ? "ri-sun-fill" : "ri-moon-fill"}></i>
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <i className={open ? "ri-close-line" : "ri-menu-line"}></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
