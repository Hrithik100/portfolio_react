import "./App.css";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Ui/Hero";
import Services from "./components/Ui/Services";
import Portfolio from "./components/Ui/Portfolio";
import Contact from "./components/Ui/Contact";

function App() {
  const dark = useSelector((s) => s.darkMode.value);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  return (
    <>
      <ToastContainer position="top-center" theme={dark ? "dark" : "light"} />
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
