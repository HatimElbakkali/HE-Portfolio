import { motion, AnimatePresence } from "framer-motion";
import { education } from "../data/eduction";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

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
        <div className="">
          <h1 className="max-w-[600px] font-title font-medium text-4xl text-center">
            A continuous journey of learning, growth, and technical excellence,
            building a strong foundation in software development and
            engineering.
          </h1>
        </div>
        <div className="flex flex-col w-full">
          {education.map((ed) => (
            <div
              key={ed.id}
              className="relative group hover:bg-[#bdbdbd10] grid grid-rows-1 xl:grid-cols-[260px_1fr] xl:gap-10 border-t-1 border-[#E5E5E5] pt-6 pb-6 px-4 transition duration-200 gap-6 xl:gap-0"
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
                <h4 className="group-hover:text-primary font-text font-medium text-[16px] transition duration-200">
                  {ed.school}
                </h4>
              </div>
              <div className="min-w-0">
                <h1 className="group-hover:text-primary font-text font-semibold text-xl transition duration-200">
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
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      left: position.x,
                      top: position.y,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  />
                )}
              </AnimatePresence>
            </div>
          ))}
          <div className="border-t-1 border-[#E5E5E5] pt-6 pb-6"></div>
        </div>
      </div>
    </div>
  );
}
