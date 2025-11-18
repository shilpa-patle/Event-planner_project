import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section text-white d-flex align-items-center">
        <div className="overlay"></div>
        <div className="container text-center position-relative">
          <h1 className="display-4 fw-bold mb-3 animate__animated animate__fadeInDown">
            Crafting Memorable Celebrations
          </h1>
          <p className="lead mb-4 animate__animated animate__fadeInUp">
            Your dreams, our expertise — turning moments into lifetime memories.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
