import React from "react";
import styles from "./VerfiedEmployees2.module.css";
import pic2 from "../../../assets/PNGs/pic2.png";
import s2 from "../../../assets/SVGs/iconsvg.svg";

export default function VerifiedEmployees2() {
  return (
    <div className={styles.mainDiv}>
      <div className={styles.InsideDiv}>
        <div className={styles.headingDiv}>
          <h1 className={styles.h1}>
            Employees Can Get<strong> Verified</strong>
          </h1>
          <div className={styles.box1}>
            <span className={styles.span1}>
              <img src={s2} alt="img" id={styles.imag1} />
              <strong>Boost Your Credibility</strong>
            </span>
            <p className={styles.para1}>
              Stand out with a verified profile that builds trust and attracts
              top companies.
            </p>
          </div>
          <div className={styles.box1}>
            <span className={styles.span1}>
              <img src={s2} alt="img" id={styles.imag1} />
              <strong>Increase Job Opportunities</strong>
            </span>
            <p className={styles.para1}>
              Verified employees are more likely to get noticed and hired by
              leading organizations.
            </p>
          </div>
          <div className={styles.box1}>
            <span className={styles.span1}>
              <img src={s2} alt="img" id={styles.imag1} />
              <strong>Showcase Authentic Experience</strong>
            </span>
            <p className={styles.para1}>
              Highlight your genuine skills and work history with proof backed
              verification.
            </p>
          </div>
        </div>
        <div className={styles.picDiv}>
          <img src={pic2} alt="image" />
        </div>
      </div>
    </div>
  );
}
