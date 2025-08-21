import React from "react";
import Hero from "./Hero/Hero";
import styles from "./LandingPage.module.css";
import Questions from "./Questions/Questions";
import AfterQ from "./AfterQuestionsDiv/AfterQ";
import Footer from "./Footer/Footer";
import VerifiedEmployees from "./VerifiedEmployees/VerifiedEmployees";
import VerifiedEmployees2 from "./VerfiedEmployees2/VerfiedEmployees2";
import Home from "./Home/Home";
import Coursel from "./Coursel/Coursel";
import Experience from "./Experience/Experience";

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <VerifiedEmployees />
      <VerifiedEmployees2 />
      <Experience />
      <Coursel />
      <Home />
      <Questions />
      <AfterQ />
      <Footer />
    </div>
  );
}
