import React, { useEffect } from "react";
import portfolios from "../../assets/data/PortfolioData";

const Modal = ({ activeId, setShowModal }) => {
  const project = portfolios.find((p) => p.id === activeId);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setShowModal(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [setShowModal]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={() => setShowModal(false)}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn modal-close" onClick={() => setShowModal(false)} aria-label="Close details" autoFocus>
          <i className="ri-close-line"></i>
        </button>
        <img src={project.imgUrl} alt={`${project.title} screenshot`} />
        <div className="modal-body">
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <ul className="chips" aria-label="Technologies">
            {project.technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="modal-links">
            {project.siteUrl && (
              <a className="btn" href={project.siteUrl} target="_blank" rel="noreferrer">
                <i className="ri-external-link-line"></i>Live site
              </a>
            )}
            {project.github && (
              <a className="btn btn-outline" href={project.github} target="_blank" rel="noreferrer">
                <i className="ri-github-fill"></i>GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
