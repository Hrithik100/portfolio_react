import React, { useMemo, useState } from "react";
import portfolios from "../../assets/data/PortfolioData";
import Modal from "./Modal";

const tabs = [
  ["All", "All"],
  ["Frontend", "Frontend"],
  ["Full-Stack", "Full Stack"],
];

const Portfolio = () => {
  const [nextItems, setNextItems] = useState(3);
  const [selectTab, setSelectTab] = useState("All");
  const [activeId, setActiveId] = useState(null);

  const filtered = useMemo(
    () => (selectTab === "All" ? portfolios : portfolios.filter((p) => p.category === selectTab)),
    [selectTab]
  );

  const pick = (tab) => {
    setSelectTab(tab);
    setNextItems(3);
  };

  return (
    <section className="section" id="portfolio">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">My projects</h2>
          <div className="tabs" role="group" aria-label="Filter projects">
            {tabs.map(([value, label]) => (
              <button key={value} aria-pressed={selectTab === value} onClick={() => pick(value)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="works">
          {filtered.slice(0, nextItems).map((p) => (
            <article className="work" key={p.id}>
              <button className="work-shot" onClick={() => setActiveId(p.id)} aria-label={`Open details for ${p.title}`}>
                <img src={p.imgUrl} alt={`${p.title} screenshot`} loading="lazy" className="object-contain" />
              </button>
              <div className="work-meta">
                <h3>{p.title}</h3>
                <span className="tag">{p.category === "Full-Stack" ? "Full stack" : p.category}</span>
              </div>
              <p className="work-tech">
                {p.technologies.slice(0, 3).join(", ")}
                {p.technologies.length > 3 ? ` +${p.technologies.length - 3} more` : ""}
              </p>
              <button className="text-link" onClick={() => setActiveId(p.id)}>See details</button>
            </article>
          ))}
        </div>

        {nextItems < filtered.length && (
          <div className="more">
            <button className="btn btn-outline" onClick={() => setNextItems((n) => n + 3)}>
              Load more
            </button>
          </div>
        )}
      </div>
      {activeId && <Modal setShowModal={() => setActiveId(null)} activeId={activeId} />}
    </section>
  );
};

export default Portfolio;
