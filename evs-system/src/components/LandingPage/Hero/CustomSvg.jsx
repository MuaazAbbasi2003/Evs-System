import React from "react";
import styles from "./Hero.module.css";

export default function CustomSvg() {
  return (
    <svg
      width="100vw"
      height="80%"
      viewBox="0 0 1728 701"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      id={styles.svg1}
    >
      <path
        opacity="1.1"
        d="M0 100H1728M0 200H1728M0 300H1728M0 400H1728M0 500H1728M0 600H1728M0 700H1728M100 700V0M200 700V0M300 700V0M400 700V0M500 700V0M600 700V0M700 700V0M800 700V0M900 700V0M1000 700V0M1100 700V0M1200 700V0M1300 700V0M1400 700V0M1500 700V0M1600 700V0"
        stroke="url(#paint0_radial_67_383)"
        stroke-width="1.2"
      />
      <defs>
        <radialGradient
          id="paint0_radial_67_383"
          cx="0"
          cy="0"
          r="1.2"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(864 350) rotate(90) scale(350 864)"
        >
          <stop stop-color="white" />
          <stop offset="1.836538" stop-color="transparent" />
        </radialGradient>
      </defs>
    </svg>
  );
}
