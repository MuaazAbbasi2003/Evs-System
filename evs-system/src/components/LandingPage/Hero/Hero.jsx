import React from "react";
import styles from "./Hero.module.css";
import CustomSvg from "./CustomSvg";
import st1 from "../../../assets/PNGs/st1.png";
import st2 from "../../../assets/PNGs/st2.png";
import st3 from "../../../assets/PNGs/st3.png";
import st4 from "../../../assets/PNGs/st4.png";
import st5 from "../../../assets/PNGs/st5.png";

export default function Hero() {
  return (
    <div className={styles.mainDiv}>
      <CustomSvg></CustomSvg>
      <div className={styles.Div1}>
        <div className={styles.headings}>
          <h1>Discover Your Ideal Hire and Your Next Career Move</h1>
          <p>
            EVS bridges the gap between trusted companies and verified
            professionals, making hiring and job seeking faster, safer, and more
            reliable
          </p>
          <div className={styles.buttonDiv}>
            <button id={styles.button1}>Login</button>
            <button id={styles.button2}>Register</button>
          </div>
        </div>
        <div className={styles.images1}>
          <div className={styles.img1}>
            <img src={st1} alt="image1" />
            <div className={styles.p1}>
              <p>Hire only verified professionals with trusted background</p>
            </div>
          </div>
          <div className={styles.img2}>
            <img src={st2} alt="image1" />
            <div className={styles.p2}>
              <p>Save time with fast and reliable verification.</p>
            </div>
          </div>
          <div className={styles.img3}>
            <img src={st3} alt="image1" />
            <div className={styles.p3}>
              <p>Access a pool of skilled and experienced talent</p>
            </div>
          </div>
          <div className={styles.img4}>
            <img src={st4} alt="image1" />
            <div className={styles.p2}>
              <p>Access a pool of skilled and experienced talent</p>
            </div>
          </div>
          <div className={styles.img5}>
            <img src={st5} alt="image1" />
          </div>
        </div>
      </div>
    </div>
  );
}
