import React from "react";
import styles from "./VerifiedEmployees.module.css";
import pic1 from "../../../assets/PNGs/pic1.png";
import s2 from "../../../assets/SVGs/iconsvg.svg";

export default function VerifiedEmployees() {
  return (
    <div className={styles.mainDiv}>
      <div className={styles.InsideDiv}>
        <div className={styles.picDiv}>
          <img src={pic1} alt="image" />
        </div>
        <div className={styles.headingDiv}>
          <h1 className={styles.h1}>
            Companies Can find <strong> Verified employees</strong>
          </h1>
          <div className={styles.box1}>
            <span className={styles.span1}>
              <img src={s2} alt="img" id={styles.imag1} />
              <strong>Hire with Confidence</strong>
            </span>
            <p className={styles.para1}>
              Get access to employees with verified experience, ensuring you
              bring only trusted talent into your team.
            </p>
          </div>
          <div className={styles.box1}>
            <span className={styles.span1}>
              <img src={s2} alt="img" id={styles.imag1} />
              <strong>Save Time in Recruitment</strong>
            </span>
            <p className={styles.para1}>
              Our platform simplifies verification, helping you quickly
              shortlist the right candidates without lengthy background checks.
            </p>
          </div>
          <div className={styles.box1}>
            <span className={styles.span1}>
              <img src={s2} alt="img" id={styles.imag1} />
              <strong>Build a Reliable Workforce</strong>
            </span>
            <p className={styles.para1}>
              By hiring verified professionals, you strengthen your company’s
              credibility and reduce the risk of bad hires.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
