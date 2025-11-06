import React from "react";
import style from "./Styles/DataCount.module.css"
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
function DataCount() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
    const items = [
        { end: 470, suffix: "+", label: "Active Students" },
        { end: 6, suffix: "+", label: "Education Courses" },
        { end: 46, suffix: "+", label: "Experience Teachers" },
        { end: 120, suffix: "+", label: "Get Placed" },
      ];
  return (
    <section className={style.countSec}>
      <div
        className="elementor-shape elementor-shape-top"
        data-negative="false"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 283.5 19.6"
          preserveAspectRatio="none"
        >
          <path
            className="elementor-shape-fill"
            style={{ opacity: 0.33, fill: "#004583" }}
            d="M0 0L0 18.8 141.8 4.1 283.5 18.8 283.5 0z"
          ></path>
          <path
            className="elementor-shape-fill"
            style={{ opacity: 0.33, fill: "#004583" }}
            d="M0 0L0 12.6 141.8 4 283.5 12.6 283.5 0z"
          ></path>
          <path
            className="elementor-shape-fill"
            style={{ opacity: 0.33, fill: "#004583" }}
            d="M0 0L0 6.4 141.8 4 283.5 6.4 283.5 0z"
          ></path>
          <path
            style={{ fill: "#004583" }}
            className="elementor-shape-fill"
            d="M0 0L0 1.2 141.8 4 283.5 1.2 283.5 0z"
          ></path>
        </svg>{" "}
      </div>
      <div className={style.companyInfo} ref={ref}>
      {items.map(({ end, suffix, label }, i) => (
        <div key={i} className={style.infoItem}>
          <h1 className={style.infoNumber}>
            {inView ? (
              <CountUp end={end} duration={2} suffix={suffix} />
            ) : (
              `0${suffix}`
            )}
          </h1>
          <p className={style.infoLabel}>{label}</p>
        </div>
      ))}
    </div>


      <div
        className={`elementor-shape elementor-shape-bottom`}
        data-negative="false"
        style={{ transform: "rotate(180deg)" }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 283.5 19.6"
          preserveAspectRatio="none"
        >
          <path
            className="elementor-shape-fill"
            style={{ opacity: 0.33, fill: "#004583" }}
            d="M0 0L0 18.8 141.8 4.1 283.5 18.8 283.5 0z"
          ></path>
          <path
            className="elementor-shape-fill"
            style={{ opacity: 0.33, fill: "#004583" }}
            d="M0 0L0 12.6 141.8 4 283.5 12.6 283.5 0z"
          ></path>
          <path
            className="elementor-shape-fill"
            style={{ opacity: 0.33, fill: "#004583" }}
            d="M0 0L0 6.4 141.8 4 283.5 6.4 283.5 0z"
          ></path>
          <path
            style={{ fill: "#004583" }}
            className="elementor-shape-fill"
            d="M0 0L0 1.2 141.8 4 283.5 1.2 283.5 0z"
          ></path>
        </svg>{" "}
      </div>
    </section>
  );
}

export default DataCount;
