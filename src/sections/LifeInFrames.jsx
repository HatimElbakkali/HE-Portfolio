import { useState } from "react";
import { motion } from "framer-motion";

import {images} from "../data/lifeInFrames.js"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const VIEWPORT = { once: true, amount: 0.1 };

export default function SocialsSection() {
  const [active, setActive] = useState(null);
  const mid = (images.length - 1) / 2;

  return (
    <section
      onClick={() => setActive(null)}
      className="app-container text-center"
    >
        <motion.h2
          className="font-title text-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          / Life in Frames
        </motion.h2>

      <div className="mx-auto mt-10 flex justify-center md:mt-12">
        {images.map((src, i) => {
          const offset = i - mid;
          const abs = Math.abs(offset);
          const isActive = active === i;

          return (
            <motion.div
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setActive(isActive ? null : i);
              }}
              data-active={isActive}
              initial={{ opacity: 0, y: 200 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 15,
                delay: i * 0.08,
              }}
              whileHover={{ zIndex: 50 }}
              style={{
                "--o": offset,
                "--a": abs,
                zIndex: isActive ? 60 : 10 - abs,
                transformOrigin: "bottom center",
              }}
              className="
  group shrink-0 cursor-pointer
  -mx-[5vw] h-[40vw] w-[21vw] rounded-[4.5vw]
  [--r:3deg] [--dy:8px]
  sm:-mx-4 sm:h-[220px] sm:w-[125px] sm:rounded-[24px] sm:[--r:4deg] sm:[--dy:12px]
  md:-mx-5 md:h-[260px] md:w-[150px] md:rounded-[28px] md:[--r:4deg] md:[--dy:14px]
  lg:-mx-6 lg:h-[300px] lg:w-[180px] lg:rounded-[32px] lg:[--r:5deg] lg:[--dy:16px]
  xl:-mx-6 xl:h-[320px] xl:w-[190px] xl:[--r:5deg] xl:[--dy:18px]
"
            >
              <div
                className="h-full w-full origin-bottom overflow-hidden rounded-[inherit] bg-neutral-300
                           transition-transform duration-300 ease-out
                           [transform:translateY(calc(var(--a)*var(--dy)))_rotate(calc(var(--o)*var(--r)))]
                           group-hover:[transform:translateY(calc(var(--a)*var(--dy)-20px))_rotate(0deg)_scale(1.06)]
                           group-data-[active=true]:[transform:translateY(calc(var(--a)*var(--dy)-20px))_rotate(0deg)_scale(1.35)]"
              >
                <img
                  src={src}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
