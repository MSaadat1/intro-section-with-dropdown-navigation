import { PageData } from "./pageData";
import "./App.css";
import { useState } from "react";
import { Novelists } from "./Novelists";

function App() {
  const [active, setActive] = useState(false);
  const [activeCompany, setActiveCompany] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  function handleFeature() {
    setActive(!active);
  }
  function handleCompany() {
    setActiveCompany(!activeCompany);
  }
  function handleOpen() {
    setIsOpen(!isOpen);
    if (isOpen) {
      setActive(false);
      setActiveCompany(false);
    }
  }
  return (
    <main className="main-page">
      <nav className="navbar">
        <div className="logo-navlist">
          <div className="logo">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.svg`}
              alt="logo"
            />
          </div>
          <div className="navlists">
            <Novelists
              handleCompany={handleCompany}
              handleFeature={handleFeature}
              active={active}
              activeCompany={activeCompany}
            />
          </div>
        </div>
        <div className="login-register">
          <button className="login-btn">Login</button>
          <button className="register-btn">Register</button>
        </div>
        <button className="menu-btn" onClick={handleOpen}>
          <img
            src={
              isOpen
                ? `${import.meta.env.BASE_URL}images/icon-close-menu.svg`
                : `${import.meta.env.BASE_URL}images/icon-menu.svg`
            }
            alt="menu-icon"
          />
        </button>
      </nav>
      {isOpen && (
        <>
          <div className="overlay" onClick={handleOpen}></div>
          <div className="menu-lists">
            <Novelists
              handleCompany={handleCompany}
              handleFeature={handleFeature}
              active={active}
              activeCompany={activeCompany}
            />
            <div className="menu-register">
              <button className="login-btn">Login</button>
              <button className="register-btn">Register</button>
            </div>
          </div>
        </>
      )}
      <section className="main">
        <div className="main-details">
          {PageData.map((item) => {
            return (
              <div className="details">
                <div className="itemInfo">
                  <h1 className="main-header">{item.topic}</h1>
                  <h1 className="main-subheader">{item.subtopic}</h1>
                  <p className="main-para">{item.description}</p>
                  <button className="main-btn">Learn More</button>
                </div>
                <div className="itemLists">
                  <ul>
                    <li key={`${item.id}-data`}>
                      <img src={item.imageData} alt="Data analyst" />
                    </li>
                    <li key={`${item.id}-audio`}>
                      <img src={item.imageAudio} alt="Audio recording" />
                    </li>
                    <li key={`${item.id}-meet`}>
                      <img src={item.imageMeet} alt="Online meeting" />
                    </li>
                    <li key={`${item.id}-maker`}>
                      <img src={item.imageMaker} alt="Content maker" />
                    </li>
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
        <div className="main-image">
          <picture>
            <source
              media="(max-width: 600px)"
              srcSet={`${import.meta.env.BASE_URL}images/image-hero-mobile.png`}
            />
            <img
              src={`${import.meta.env.BASE_URL}images/image-hero-desktop.png`}
              alt="Hero image"
            />
          </picture>
          {/* <img src="./images/image-hero-desktop.png" alt="Hero image" /> */}
        </div>
      </section>
      <footer className="attribution">
        Challenge by{" "}
        <a href="https://www.frontendmentor.io?ref=challenge">
          Frontend Mentor
        </a>
        . Coded by <a href="#">Mezhgan Saadat</a>.
      </footer>
    </main>
  );
}

export default App;
