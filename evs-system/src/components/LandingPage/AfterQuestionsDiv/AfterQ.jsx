import React from "react";
import styles from "./AfterQ.module.css";
import img1 from "../../../assets/SVGs/img1.svg";

export default function AfterQ() {
  return (
    <div className={styles.mainDIV2}>
      <div className={styles.Div2}>
        <img src={img1} alt="a vector" className={styles.img1} />
      </div>
      <div className={styles.Div3}>
        <h1>Get Started Today</h1>
        <p>
          Join our platform and connect with qualified professionals for your
          company's success
        </p>
        <button>Get Started--free</button>
      </div>
    </div>
  );
}
