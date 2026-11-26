"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { FaGooglePlay, FaExternalLinkAlt } from "react-icons/fa";
import { SiTelegram, SiGooglesheets } from "react-icons/si";
import SliderBtn from "./SliderBtn";

const projectsList = [
  {
    id: "avadh",
    num: "01",
    title: "Avadh Kitchen Equipments",
    category: "Mobile App Ecosystem",
    description:
      "A high-performance mobile solution for Rajkot's leading industrial kitchen manufacturer. I engineered an enterprise-grade inventory system that tracks specialized heavy machinery, reducing manual stock errors by 40% and streamlining client quotations.",
    stack: ["React Native", "Next.js", "MongoDB"],
  },
  {
    id: "diningrelay",
    num: "02",
    title: "DiningRelay",
    category: "Backend Automation Engine",
    description:
      "A seamless backend automation engine designed to eliminate manual data entry. By leveraging AI to parse natural language orders via Telegram, it instantly structure the data into Google Sheets—optimizing logistics and order fulfillment.",
    stack: ["Python", "Telegram API", "Groq", "Google Sheets API"],
  },
  {
    id: "reelssaver",
    num: "03",
    title: "Reels Saver",
    category: "Full-Stack Web Utility",
    description:
      "A high-speed, SEO-optimized web utility designed for seamless content downloading. The robust backend API is built with Python and FastAPI, while the frontend is powered by Next.js for a lightning-fast user experience.",
    stack: ["Next.js", "Python", "FastAPI"],
  },
];

const AVADH_VIDEO_OPTIMIZED_URL =
  "https://res.cloudinary.com/on9ik6x5/video/upload/q_auto,w_480,ac_none/WhatsApp_Video_2026-11-26_at_18.15.11_myhx6k.mp4";
const AVADH_VIDEO_FALLBACK_URL =
  "https://res.cloudinary.com/on9ik6x5/video/upload/WhatsApp_Video_2026-11-26_at_18.15.11_myhx6k.mp4";
const AVADH_VIDEO_POSTER_URL =
  "https://res.cloudinary.com/on9ik6x5/video/upload/so_0,w_480,q_auto/WhatsApp_Video_2026-11-26_at_18.15.11_myhx6k.jpg";

const AvadhMockup = () => {
  const videoRef = React.useRef(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="relative w-[180px] h-[400px] xl:w-[189px] xl:h-[420px] bg-slate-900 rounded-[2.5rem] border-8 border-black shadow-2xl overflow-hidden flex items-center justify-center">
      {/* Dynamic Island / Notch */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-20"></div>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={AVADH_VIDEO_POSTER_URL}
        className="w-full h-full object-cover opacity-90"
      >
        <source src={AVADH_VIDEO_OPTIMIZED_URL} type="video/mp4" />
        <source src={AVADH_VIDEO_FALLBACK_URL} type="video/mp4" />
      </video>
    </div>
  );
};

const DiningRelayMockup = () => {
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    let timeouts = [];
    const runSequence = () => {
      setStep(0);
      timeouts.push(setTimeout(() => setStep(1), 1000)); // Mayur: Hi, I need 5 tiffins...
      timeouts.push(setTimeout(() => setStep(2), 2000)); // Bot typing...
      timeouts.push(setTimeout(() => setStep(3), 3000)); // Bot: Where to deliver?
      timeouts.push(setTimeout(() => setStep(4), 4500)); // Mayur: Marwadi Uni...
      timeouts.push(setTimeout(() => setStep(5), 5500)); // Bot typing...
      timeouts.push(setTimeout(() => setStep(6), 6500)); // Bot: Confirmed.
      timeouts.push(setTimeout(() => setStep(7), 7500)); // Sheet updates
      timeouts.push(setTimeout(() => runSequence(), 12000));
    };

    runSequence();
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-[90%] xl:w-full h-[90%] bg-slate-900 border border-slate-700 rounded-xl flex flex-col shadow-2xl overflow-hidden relative z-10">
      {/* Terminal Header */}
      <div className="h-10 bg-[#1c1c22] border-b border-white/5 flex items-center px-4 gap-2 shrink-0">
        <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
        <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        <span className="ml-4 text-[11px] font-mono tracking-wider text-white/40 bg-black/40 px-2 py-1 rounded">automation-engine.py</span>
      </div>

      {/* Split Pane */}
      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
        {/* Left Pane - Telegram */}
        <div className="flex-1 border-b sm:border-b-0 sm:border-r border-slate-700 p-3 flex flex-col gap-2 bg-[#0e1621] relative">
          <div className="flex items-center gap-2 mb-1">
            <SiTelegram className="text-[#3390ec] text-lg" />
            <span className="text-white font-medium text-xs">Telegram Trigger</span>
          </div>

          <div className="flex-1 overflow-hidden flex flex-col gap-2 relative z-10">
            <AnimatePresence>
              {step >= 1 && (
                <motion.div
                  key="msg1"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="self-end bg-[#2b5278] text-white p-2 rounded-xl rounded-br-none text-[10px] shadow-sm max-w-[85%]"
                >
                  <span className="block text-[8px] text-[#3390ec] font-bold mb-0.5">Mayur Ahir</span>
                  Hi, I need 5 tiffins for today.
                </motion.div>
              )}
              {step >= 3 && (
                <motion.div
                  key="msg2"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="self-start bg-[#182533] text-white p-2 rounded-xl rounded-bl-none text-[10px] shadow-sm max-w-[85%] border border-white/5"
                >
                  <span className="block text-[8px] text-[#00FFFF] font-bold mb-0.5">DiningRelay AI</span>
                  Got it, Mayur! Where should I deliver them?
                </motion.div>
              )}
              {step >= 4 && (
                <motion.div
                  key="msg3"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="self-end bg-[#2b5278] text-white p-2 rounded-xl rounded-br-none text-[10px] shadow-sm max-w-[85%]"
                >
                  Marwadi University campus, Rajkot.
                </motion.div>
              )}
              {step >= 6 && (
                <motion.div
                  key="msg4"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="self-start bg-[#182533] text-white p-2 rounded-xl rounded-bl-none text-[10px] shadow-sm max-w-[85%] border border-white/5"
                >
                  <span className="block text-[8px] text-[#00FFFF] font-bold mb-0.5">DiningRelay AI</span>
                  Order confirmed for 5 tiffins at Marwadi Uni. Updating logistics...
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="absolute bottom-2 left-3 right-3 flex items-center gap-2 opacity-70 bg-[#0e1621] pt-1 z-20">
            {step === 0 && (
              <>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] text-white/70">Listening for messages...</span>
              </>
            )}
            {(step === 1 || step === 4) && (
              <>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] text-white/70">Connecting to AI...</span>
              </>
            )}
            {(step === 2 || step === 5) && (
              <>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] text-white/70">Processing intent via Groq...</span>
              </>
            )}
            {step === 6 && (
              <>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] text-white/70">Syncing with Google Sheets API...</span>
              </>
            )}
            {step >= 7 && (
              <>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-[9px] text-white/70">Data pushed successfully.</span>
              </>
            )}
          </div>
        </div>

        {/* Right Pane - Google Sheets */}
        <div className="flex-1 p-4 bg-slate-100 flex flex-col gap-2 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-1">
            <SiGooglesheets className="text-[#0f9d58] text-lg" />
            <span className="text-slate-800 font-bold text-xs">Parsed Output</span>
          </div>
          <div className="bg-white rounded border border-slate-300 shadow-sm overflow-hidden text-[10px] text-slate-800 flex-1 relative">
            <div className="grid grid-cols-3 bg-slate-200 border-b border-slate-300 font-bold p-1.5">
              <div>Name</div>
              <div>Qty</div>
              <div>Location</div>
            </div>

            <div className="grid grid-cols-3 p-1.5 border-b border-slate-200 bg-white items-center opacity-50">
              <div className="truncate">Rahul D.</div>
              <div className="text-green-600 font-bold">2</div>
              <div className="text-blue-600 truncate">Atmiya Uni</div>
            </div>
            <div className="grid grid-cols-3 p-1.5 border-b border-slate-200 bg-slate-50 items-center opacity-50">
              <div className="truncate">Priya S.</div>
              <div className="text-green-600 font-bold">1</div>
              <div className="text-blue-600 truncate">Kalawad Rd</div>
            </div>

            <AnimatePresence>
              {step >= 7 && (
                <motion.div
                  key="new-row"
                  initial={{ opacity: 0, backgroundColor: "#bbf7d0" }}
                  animate={{ opacity: 1, backgroundColor: "#dcfce7" }}
                  transition={{ duration: 1 }}
                  className="grid grid-cols-3 p-1.5 border-b border-slate-200 items-center"
                >
                  <div className="truncate font-semibold">Mayur Ahir</div>
                  <div className="text-green-600 font-bold">5</div>
                  <div className="text-blue-600 truncate">Marwadi Uni</div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute bottom-2 w-full text-center text-slate-400 font-mono text-[9px]">
              Live updates via API
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReelsSaverMockup = () => (
  <div className="w-[90%] xl:w-full h-[90%] bg-[#111115] border border-white/10 rounded-xl flex flex-col shadow-2xl overflow-hidden relative z-10">
    {/* Browser Window Header */}
    <div className="h-10 bg-[#1c1c22] border-b border-white/5 flex items-center px-4 gap-2 shrink-0">
      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
      <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>

      {/* URL Bar */}
      <div className="ml-4 flex-1 max-w-[250px] h-6 bg-black/40 rounded flex items-center px-3 overflow-hidden">
        <span className="text-[10px] font-mono text-white/50 truncate">https://reelsave.vercel.app  </span>
      </div>
    </div>

    {/* Iframe Container */}
    <div className="flex-1 w-full bg-white relative">
      {/* 
        Using an iframe to show the actual live site. 
        Note: The site must allow embedding (no X-Frame-Options: DENY) 
      */}
      <iframe
        src="https://reelsave.vercel.app"
        className="absolute inset-0 w-full h-full border-0"
        title="Reels Saver Live Preview"
        sandbox="allow-scripts allow-same-origin allow-forms"
      />
    </div>
  </div>
);

const Projects = () => {
  const [projects, setProjects] = useState(projectsList[0]);

  const handleSlideChange = (swiper) => {
    const currentSlideIndex = swiper.activeIndex;
    setProjects(projectsList[currentSlideIndex]);
  };

  return (
    <>
      <style>{`
        .cyber-scrollbar::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .cyber-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 255, 255, 0.05);
          border-radius: 10px;
        }
        .cyber-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 255, 0.4);
          border-radius: 10px;
        }
        .cyber-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 255, 0.9);
        }
      `}</style>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
        }}
        className="min-h-[80vh] flex justify-center py-12 xl:px-0"
      >
        <div className="container mx-auto">
          <div className="flex flex-col xl:flex-row xl:gap-[30px]">

            {/* Animated Left Content Column */}
            <div className="w-full xl:w-[50%] xl:h-[450px] flex flex-col xl:justify-center order-2 xl:order-none relative pt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={projects.num}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex flex-col gap-[20px]"
                >

                  {/* Outline Number */}
                  <div className="text-8xl leading-none font-extrabold text-transparent font-outline-2 select-none pt-2 pb-2">
                    {projects.num}
                  </div>

                  {/* Category & Title */}
                  <div>
                    <h3 className="text-[#00FFFF] font-mono text-sm tracking-widest uppercase mb-2">
                      {"//"} {projects.category}
                    </h3>
                    <h2 className="text-[42px] text-white font-bold leading-tight capitalize">
                      {projects.title}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-white/70 max-w-[450px] text-lg leading-relaxed max-h-[110px] overflow-y-auto pr-4 cyber-scrollbar">
                    {projects.description}
                  </p>

                  {/* Tech Stack */}
                  <ul className="flex flex-wrap gap-3 mt-2">
                    {projects.stack.map((item, index) => {
                      return (
                        <li
                          className="text-sm font-medium text-[#00FFFF] bg-[#00FFFF]/10 px-3 py-1.5 rounded border border-[#00FFFF]/20"
                          key={index}
                        >
                          {item}
                        </li>
                      );
                    })}
                  </ul>

                  {/* Optional Google Play Badge for Avadh */}
                  {projects.id === 'avadh' && (
                    <div className="mt-2 flex items-center">
                      <a
                        href="https://play.google.com/store/apps/details?id=com.damjiahirsorganization.avadhkitchenandequipments"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-black text-white border border-white/20 px-4 py-2.5 rounded-lg flex items-center gap-3 cursor-pointer hover:border-white/50 transition-colors w-max shadow-lg"
                      >
                        <FaGooglePlay className="text-2xl text-white" />
                        <div className="flex flex-col">
                          <span className="text-[9px] font-bold tracking-widest leading-none uppercase text-white/70 mb-0.5">Get it on</span>
                          <span className="font-semibold text-[15px] leading-none">Google Play</span>
                        </div>
                      </a>
                    </div>
                  )}

                  <div className="border-b border-white/10 w-full my-2"></div>

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Slider Column (Creative Mockups) */}
            <div className="w-full xl:w-[50%] mt-8 xl:mt-0 relative">
              <Swiper
                spaceBetween={30}
                slidesPerView={1}
                onSlideChange={handleSlideChange}
                className="xl:h-[460px] pb-12 xl:pb-0"
              >
                {projectsList.map((project, index) => {
                  return (
                    <SwiperSlide key={index}>
                      <div className="h-[400px] xl:h-[460px] w-full flex items-center justify-center overflow-hidden relative group">
                        {project.id === "avadh" && <AvadhMockup />}
                        {project.id === "diningrelay" && <DiningRelayMockup />}
                        {project.id === "reelssaver" && <ReelsSaverMockup />}
                      </div>
                    </SwiperSlide>
                  );
                })}

                {/* Slider Controls */}
                <SliderBtn
                  containerStyle="flex gap-3 absolute right-0 bottom-0 z-20 w-full justify-end px-2 xl:px-0"
                  btnStyle="text-[20px] w-[45px] h-[45px] bg-[#1c1c22] border border-[#00FFFF]/50 flex items-center justify-center text-[#00FFFF] hover:bg-[#00FFFF] hover:text-[#1c1c22] transition-all duration-300 rounded"
                />
              </Swiper>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default Projects;