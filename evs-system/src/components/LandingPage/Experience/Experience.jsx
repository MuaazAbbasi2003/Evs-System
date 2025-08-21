import React from "react";
import styles from "./Experience.module.css";
import ic3 from "../../../assets/SVGs/ic3.svg";
import ic4 from "../../../assets/SVGs/ic4.svg";
import ic5 from "../../../assets/SVGs/ic5.svg";

export default function Experience() {
  return (
    <div className={styles.mainDiv}>
      <div className={styles.head}>
        <h1>
          Effortlessly <strong>Verify Employee Experience</strong> with Our
          Platform
        </h1>
        <p>
          Building trust in the hiring process is easier than ever with our
          platform. Companies can seamlessly verify employee records and past
          experiences in just a few clicks, saving valuable time while ensuring
          every hire is genuine and reliable. Our secure system provides an
          extra layer of protection for workforce decisions, while the
          streamlined process allows you to focus more on growth and less on
          uncertainty
        </p>
      </div>
      <div className={styles.cards}>
        <div className={styles.card1}>
          <div className={styles.cardTop}>
            <img src={ic3} alt="an image" />
            <strong>Secure Verification</strong>
          </div>
          <div className={styles.cardbottom}>
            <p>
              Ensure every hire is authentic with our safe and reliable
              verification process. Our platform helps you validate employee
              experience quickly and accurately, reducing risks in hiring
              decisions.
            </p>
          </div>
        </div>
        <div className={styles.card1}>
          <div className={styles.cardTop}>
            <img src={ic4} alt="an image" />
            <strong>Easy Search Filters</strong>
          </div>
          <div className={styles.cardbottom}>
            <p>
              Quickly find the right employees or companies using smart filters
              tailored to your needs.
            </p>
          </div>
        </div>
        <div className={styles.card1}>
          <div className={styles.cardTop}>
            <img src={ic5} alt="an image" />
            <strong>Confirmation Process</strong>
          </div>
          <div className={styles.cardbottom}>
            <p>
              Speed up hiring with our streamlined process that makes
              verification simple and efficient. From start to finish, we help
              you save time while ensuring every hire is reliable and
              trustworthy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
