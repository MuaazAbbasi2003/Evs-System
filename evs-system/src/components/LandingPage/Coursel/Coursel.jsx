import React, { useState } from "react";
import styles from "./Cursel.module.css";
import dash from "../../../assets/PNGs/dash.png";
import dash2 from "../../../assets/PNGs/dash2.png";
import ic1 from "../../../assets/SVGs/ic1.svg";
import ic2 from "../../../assets/SVGs/ic2.svg";

export default function Coursel() {
  const [hell, sethell] = useState(true);
  function ChangePic() {
    sethell(!hell);
  }
  return (
    <div className={styles.mainDiv}>
      <div className={styles.Div1}>
        <div className={styles.ButtonDiv}>
          <button className={hell ? styles.b1 : styles.b2} onClick={ChangePic}>
            Companies Panel
          </button>
          <button className={hell ? styles.b2 : styles.b1} onClick={ChangePic}>
            Employees Panel
          </button>
        </div>
        <div className={styles.CourselDiv}>
          {/*
           */}
          <div className={styles.leftArrow}>
            <button className={styles.arrow} onClick={ChangePic}>
              <img src={ic1} alt="arrow" />
            </button>
          </div>
          <div className={styles.imgDiv1}>
            <img src={hell ? dash : dash2} alt="" className={styles.dash1} />
          </div>
          <div className={styles.leftArrow}>
            <button className={styles.arrow} onClick={ChangePic}>
              <img src={ic2} alt="arrow" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
