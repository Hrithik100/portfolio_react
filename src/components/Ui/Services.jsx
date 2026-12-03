import React from "react";
import FrontImg from "../../assets/images/frontend.png";
import BackImg from "../../assets/images/backend.png";
import js from "../../assets/images/js.png";
import html from "../../assets/images/html.png";
import css from "../../assets/images/css.png";
import react from "../../assets/images/react.png";
import tailwind from "../../assets/images/tailwind.png";
import redux from "../../assets/images/redux.png";
import sass from "../../assets/images/sass.png";
import mui from "../../assets/images/mui.png";
import bootstrap from "../../assets/images/bootstrap.png";
import npm from "../../assets/images/npm.png";
import node from "../../assets/images/node.png";
import express from "../../assets/images/express.png";
import mongodb from "../../assets/images/mongodb.png";
import ts from "../../assets/images/ts.png";
import rn from "../../assets/images/rn.png";
import expo from "../../assets/images/expo.png";
import mysql from "../../assets/images/mysql.png";

const groups = [
  {
    title: "Frontend development",
    icon: FrontImg,
    wide: true,
    items: [
      ["JavaScript", js],
      ["HTML", html],
      ["CSS", css],
      ["React", react],
      ["Tailwind", tailwind],
      ["Redux", redux],
      ["React Native", rn],
      ["Expo", expo],
      ["Sass", sass],
      ["Material UI", mui],
      ["TypeScript", ts],
      ["Bootstrap", bootstrap],
      ["npm", npm],
    ],
  },
  {
    title: "Backend development",
    icon: BackImg,
    items: [
      ["Node.js", node],
      ["Express", express],
      ["MySQL", mysql],
      ["MongoDB", mongodb],
    ],
  },
];

const Services = () => (
  <section className="section" id="services">
    <div className="wrap">
      <h2 className="section-title">Technologies I've been working with</h2>
      <div className="stack">
        {groups.map((g) => (
          <div className={`panel${g.wide ? " panel-wide" : ""}`} key={g.title}>
            <h3>
              <img src={g.icon} alt="" />
              {g.title}
            </h3>
            <ul className="tiles">
              {g.items.map(([name, src]) => (
                <li key={name}>
                  <img src={src} alt="" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
