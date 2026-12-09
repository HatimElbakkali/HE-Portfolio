import { motion, AnimatePresence } from "framer-motion";
import { education } from "../data/eduction";
import { useState } from "react";
import { Icon } from "@iconify/react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// container li kay-stagger les enfants
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

// slide mn l-limin l section B (l-list)
const slideIn = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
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

export default function Eduction() {
  const [activeImage, setActiveImage] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  return (
    <div id="eduction" className="app-container">
      <motion.h2
        className="font-title text-section"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
      >
        /Eduction
      </motion.h2>

      <div className="flex flex-col xl:flex-row justify-center items-center gap-14 xl:gap-28">
        {/* Section A */}
        <motion.div
          variants={charContainer}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          <h1 className="max-w-[800px] font-title font-medium text-4xl text-center">
            <motion.img
              variants={charVariant}
              className="inline-block w-15 align-middle"
              src="/src/assets/images/HatimElbakkali3D.png"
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
          {education.map((ed) => (
            <motion.div
              key={ed.id}
              variants={slideIn}
              className="relative group hover:bg-[#bdbdbd10] grid grid-rows-1 xl:grid-cols-[260px_1fr] xl:gap-10 border-t-1 border-[#E5E5E5] pt-6 pb-6 px-4 transition-colors duration-200 gap-6 xl:gap-0"
              onMouseEnter={(e) => {
                setActiveImage(ed.image);
                setPosition({ x: e.clientX, y: e.clientY });
              }}
              onMouseMove={(e) => {
                setPosition({ x: e.clientX, y: e.clientY });
              }}
              onMouseLeave={() => setActiveImage(null)}
            >
              <div>
                <p className="font-text font-medium text-[16px] text-[#737373]">
                  {ed.period}
                </p>
                <h4 className="group-hover:text-primary group-active:text-primary font-text font-medium text-[16px] transition duration-200">
                  {ed.school}
                </h4>
              </div>
              <div className="min-w-0">
                <h1 className="group-hover:text-primary group-active:text-primary font-text font-semibold text-xl transition duration-200">
                  {ed.title}
                </h1>
                <p className="font-text font-normal text-[16px] text-[#737373] mt-2 leading-6">
                  {ed.description}
                </p>
              </div>
              <AnimatePresence>
                {activeImage === ed.image && (
                  <motion.img
                    src={ed.image}
                    alt={ed.name}
                    className="pointer-events-none fixed z-[1000] w-45 rounded-[6px] -translate-x-1/2 -translate-y-1/2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      left: position.x,
                      top: position.y,
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
          <motion.div
            variants={fadeUp}
            className="border-t-1 border-[#E5E5E5] pt-6 pb-6"
          />
        </motion.div>
      </div>
    </div>
  );
}
