import dashboardImg from "../images/dashboard.png";
import ecomImg from "../images/eco.png";
import salonImg from "../images/salon.png";
import noteImg from "../images/note.png";
import portImg from "../images/port.png";
import portfolioImg from "../images/portfolio.png";
import movieImg from "../images/movie.png";
import contactImg from "../images/contact.png";
import textImg from "../images/text.png";
import expenseImg from "../images/expense.png";
import yogaImg from "../images/yoga.png";

const portfolios = [
  {
    id: 1,
    imgUrl: expenseImg,
    category: "Full-Stack",
    title: "Expense Tracker Website",
    description:
      "It is a responsive expense tracker web application that helps users manage their personal finances by tracking income, expenses, budgets, and daily spending.",
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
    ],
    siteUrl: "https://expense-frontend-q4zs.onrender.com",
    github: "https://github.com/Hrithik100/Expense-Frontend",
  },
  {
    id: 2,
    imgUrl: movieImg,
    category: "Frontend",
    title: "Movie Info Website",
    description:
      "It is a responsive movie info website where we can find details about different movies and web series.TMDB api has been used",
    technologies: ["React", "Redux-Toolkit", "Sass"],
    siteUrl: "https://movie-info-app-three.vercel.app",
    github: "https://github.com/Hrithik100/movie_info_app",
  },
  {
    id: 3,
    imgUrl: yogaImg,
    category: "Frontend",
    title: "Yoga & Fitness Website",
    description:
      "A modern, responsive yoga and fitness website designed to promote wellness and healthy living. It features dedicated sections for yoga services, trainers, courses, Ayurveda, gallery, pricing, and testimonials, providing visitors with an engaging platform to explore fitness programs and wellness services.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    siteUrl: "https://anuyogaaxom.in",
    github: "",
  },
  {
    id: 4,
    imgUrl: ecomImg,
    category: "Full-Stack",
    title: "Ecommerce Website",
    description:
      "It is a responsive ecommerce website having different role based functionalities for user and admin and payment integration",
    technologies: [
      "React",
      "Tailwind Css",
      "Context-Api",
      "Node.js",
      "MongoDB",
      "Express",
    ],
    siteUrl: "https://ecom-js-frontend.vercel.app/",
    github: "https://github.com/Hrithik100/ecom-js",
  },
  {
    id: 5,
    imgUrl: salonImg,
    category: "Frontend",
    title: "Ipsa website",
    description:
      "It a salon booking website where we can add items from menu and book for a specific date",
    technologies: ["React", "Material UI"],
    siteUrl: "",
    github: "",
  },
  {
    id: 6,
    imgUrl: portfolioImg,
    category: "Frontend",
    title: "Portfolio",
    description:
      "It is a responsive portfolio created using react js and tailwind css",
    technologies: ["React", "Tailwind Css", "Redux-Toolkit"],
    siteUrl: "https://portfolio-react-nine-tau.vercel.app",
    github: "https://github.com/Hrithik100/portfolio_react",
  },
  {
    id: 7,
    imgUrl: contactImg,
    category: "Frontend",
    title: "Contact Management Website",
    description:
      "It is a responsive contact management app having crud functionalities created using react js, redux toolkit and tailwind css",
    technologies: ["React", "Redux-Toolkit", "Tailwind Css"],
    siteUrl: "https://contact-management-lemon.vercel.app",
    github: "https://github.com/Hrithik100/contact_management",
  },
  {
    id: 8,
    imgUrl: textImg,
    category: "Frontend",
    title: "Text utility website",
    description:
      "It is a text utility app where we can do text utility functions created using react js and bootstrap",
    technologies: ["React", "Bootstrap"],
    siteUrl: "https://text-utils-swart.vercel.app",
    github: "https://github.com/Hrithik100/text_utils",
  },
  {
    id: 9,
    imgUrl: dashboardImg,
    category: "Frontend",
    title: "Omnibiz dashboard",
    description:
      "It is a admin dashboard created using react js and material ui",
    technologies: ["React", "Material Ui"],
    siteUrl: "",
    github: "",
  },
  {
    id: 10,
    imgUrl: noteImg,
    category: "Full-Stack",
    title: "E-Note website",
    description:
      "It is a note collecting website having crud functionalities and authentication",
    technologies: [
      "React",
      "Context-Api",
      "Bootstrap",
      "Node.js",
      "MongoDB",
      "Express",
    ],
    siteUrl: "",
    github: "https://github.com/Hrithik100/notebook_app",
  },
  {
    id: 11,
    imgUrl: portImg,
    category: "Frontend",
    title: "Portfolio Page",
    description: "It is simple portfolio landing page",
    technologies: ["Html", "Css", "Vanilla Javascript"],
    siteUrl: "",
    github: "https://github.com/Hrithik100/portfolio",
  },
];

export default portfolios;
