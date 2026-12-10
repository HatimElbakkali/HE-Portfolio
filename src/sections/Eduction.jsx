import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { education } from "../data/eduction";
import { useState } from "react";
import { Icon } from "@iconify/react";
import HatimElbakkali3D from "../assets/images/HatimElbakkali3D.webp";
console.log(education[0].period);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.35, delayChildren: 0.15 } },
};

const rowUp = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineDraw = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const charContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.02, delayChildren: 0.1 } },
};

const charVariant = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

function AnimatedText({ text }) {
  return text.split(" ").map((word, wi, arr) => (
    <span key={wi} className="inline-block whitespace-nowrap">
      {word.split("").map((char, ci) => (
        <motion.span key={ci} variants={charVariant} className="inline-block">
          {char}
        </motion.span>
      ))}
      {wi < arr.length - 1 && "\u00A0"}
    </span>
  ));
}

const VIEWPORT = { once: true, amount: 0.1 };

const IMG_W = 200;
const IMG_H = 260;

const getPos = (x, y) => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const left = Math.min(Math.max(x - IMG_W / 2, 12), vw - IMG_W - 12);
  const top = Math.min(Math.max(y - IMG_H / 2, 12), vh - IMG_H - 12);
  return { x: left, y: top };
};

export default function Eduction() {
  const [activeImage, setActiveImage] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  return (
    <>
      <div id="eduction" className="app-container">
        <motion.h2
          className="font-title text-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          / Education
        </motion.h2>

        <div className="flex flex-col xl:flex-row justify-center items-center gap-14 xl:gap-28">
          <motion.div
            variants={charContainer}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <h1 className="max-w-[800px] font-title font-medium text-4xl text-center">
              <motion.img
                variants={charVariant}
                loading="lazy"
                className="inline-block w-15 align-middle avatar-glow"
                src={HatimElbakkali3D}
                alt=""
              />
              <AnimatedText text="A continuous journey of learning" />
              <motion.span
                variants={charVariant}
                className="inline-block align-middle"
              >
                <Icon
                  icon="energy-icons:graduation-cap-20"
                  className="text-primary ml-1.5"
                />
              </motion.span>
              <AnimatedText text=", growth" />
              <motion.span
                variants={charVariant}
                className="inline-block align-middle"
              >
                <Icon
                  icon="energy-icons:trending-up-20"
                  className="text-primary ml-1.5"
                />
              </motion.span>
              <AnimatedText text=", and technical excellence, building" />
              <motion.span
                variants={charVariant}
                className="inline-block align-middle"
              >
                <Icon
                  icon="arcticons:emoji-hammer-and-pick"
                  className="text-primary ml-1.5 stroke-[1.75] size-10"
                />
              </motion.span>
              <AnimatedText text="a strong foundation in software development" />
              <motion.span
                variants={charVariant}
                className="inline-block align-middle"
              >
                <Icon
                  icon="andrsrxn:code-slash"
                  className="text-primary mx-1.5 stroke-[1.75] size-10"
                />
              </motion.span>
              <AnimatedText text="and engineering" />
              <motion.span
                variants={charVariant}
                className="inline-block align-middle"
              >
                <Icon
                  icon="andrsrxn:hard-hat"
                  className="text-primary mx-1.5 stroke-[1.75] size-10"
                />
              </motion.span>
              <AnimatedText text="." />
            </h1>
          </motion.div>

          <motion.div
            className="flex flex-col w-full"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {education.map((ed, index) => (
              <motion.div
                key={ed.id}
                variants={rowUp}
                className="relative group hover:bg-[#bdbdbd10] grid grid-rows-1 xl:grid-cols-[260px_1fr] xl:gap-10 pt-6 pb-6 px-4 transition-colors duration-200 gap-6 xl:gap-0"
                onMouseEnter={(e) => {
                  setActiveImage(ed.image);
                  setPosition(getPos(e.clientX, e.clientY));
                }}
                onMouseMove={(e) => setPosition(getPos(e.clientX, e.clientY))}
                onMouseLeave={() => setActiveImage(null)}
                onTouchStart={(e) => {
                  const t = e.touches[0];
                  setActiveImage(ed.image);
                  setPosition(getPos(t.clientX, t.clientY));
                }}
                onTouchMove={(e) => {
                  const t = e.touches[0];
                  setPosition(getPos(t.clientX, t.clientY));
                }}
                onTouchEnd={() => setTimeout(() => setActiveImage(null), 1200)}
                onTouchCancel={() => setActiveImage(null)}
              >
                <motion.span
                  variants={lineDraw}
                  style={{ originX: 0 }}
                  className="absolute top-0 left-0 h-px w-full bg-[#E5E5E5]"
                />
                <div>
                  <motion.p
                    variants={itemUp}
                    className={`font-text font-medium text-[16px] ${
                      index === 0 ? "text-primary" : "text-[#737373]"
                    }`}
                  >
                    {ed.period}
                  </motion.p>
                  <motion.h4
                    variants={itemUp}
                    className="group-hover:text-primary group-active:text-primary font-text font-medium text-[16px] transition-colors duration-200"
                  >
                    {ed.school}
                  </motion.h4>
                </div>

                <div className="min-w-0">
                  <motion.h1
                    variants={itemUp}
                    className="group-hover:text-primary group-active:text-primary font-text font-semibold text-xl transition-colors duration-200"
                  >
                    {ed.title}
                  </motion.h1>
                  <motion.p
                    variants={itemUp}
                    className="font-text font-normal text-[16px] text-[#737373] mt-2 leading-6"
                  >
                    {ed.description}
                  </motion.p>
                </div>
              </motion.div>
            ))}

            <motion.div variants={rowUp} className="relative">
              <motion.span
                variants={lineDraw}
                style={{ originX: 0 }}
                className="absolute top-0 left-0 h-px w-full bg-[#E5E5E5]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {activeImage && (
            <motion.img
              key={activeImage}
              src={activeImage}
              alt=""
              loading="lazy"
              style={{ width: IMG_W, height: IMG_H }}
              className="
  pointer-events-none
  fixed left-0 top-0
  z-[1000]
  w-[280px] h-[380px]
  rounded-[4px]
  object-cover
  shadow-2xl
  transition-opacity duration-500
"
              initial={{
                opacity: 0,
                scale: 0.85,
                x: position.x,
                y: position.y,
              }}
              animate={{ opacity: 1, scale: 1, x: position.x, y: position.y }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30, mass: 0.5 },
                y: { type: "spring", stiffness: 300, damping: 30, mass: 0.5 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.25, ease: "easeOut" },
              }}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
