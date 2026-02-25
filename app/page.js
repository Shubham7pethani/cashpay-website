"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  // Navbar scroll animation state
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Back to Top button visibility
  const [showBackToTop, setShowBackToTop] = useState(false);
  // Add state for arrow animation
  const [arrowAnim, setArrowAnim] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 10) {
        setShowNavbar(true);
      } else if (window.scrollY > lastScrollY) {
        setShowNavbar(false); // scrolling down
      } else {
        setShowNavbar(true); // scrolling up
      }
      setLastScrollY(window.scrollY);
      setShowBackToTop(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close mobile menu on navigation
  const handleNavClick = () => setMobileMenuOpen(false);

  // Add this useEffect to prevent background scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="font-sans w-full bg-gray-50 overflow-x-hidden"
    >
      {/* Modern Animated Navbar */}
      <AnimatePresence>
        {showNavbar && (
          <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
            className="fixed top-0 left-0 w-full z-50 bg-[#FFF6E8]/90 backdrop-blur-lg shadow-lg !border-0 !shadow-none"
            style={{
              boxShadow: "0 4px 24px 0 rgba(0,0,0,0.06)",
              borderBottom: "none",
            }}
          >
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="CashPay Logo"
                  width={40}
                  height={40}
                  className="rounded-full ring-2 ring-orange-400 bg-white shadow w-10 h-10"
                />
                <span className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent tracking-wide">
                  CashPay
                </span>
              </div>
              {/* Desktop Nav */}
              <ul className="hidden md:flex gap-6 lg:gap-8 text-gray-700 font-semibold text-base lg:text-lg">
                <li>
                  <a
                    href="#rewards"
                    className="hover:text-orange-500 transition"
                    onClick={handleNavClick}
                  >
                    Rewards
                  </a>
                </li>
                <li>
                  <a
                    href="#refer"
                    className="hover:text-orange-500 transition"
                    onClick={handleNavClick}
                  >
                    Refer & Earn
                  </a>
                </li>
                <li>
                  <a
                    href="#why-choose"
                    className="hover:text-orange-500 transition"
                    onClick={handleNavClick}
                  >
                    Why Choose
                  </a>
                </li>
                <li>
                  <a
                    href="#partners"
                    className="hover:text-orange-500 transition"
                    onClick={handleNavClick}
                  >
                    Partners
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-orange-500 transition"
                    onClick={handleNavClick}
                  >
                    FAQ
                  </a>
                </li>
              </ul>
              {/* Mobile Hamburger */}
              <button
                className={`md:hidden flex items-center justify-center w-10 h-10 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all duration-300 ease-in-out ${
                  mobileMenuOpen ? "fixed top-4 right-4 z-[200]" : ""
                }`}
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-label="Open menu"
                style={mobileMenuOpen ? { background: "#FFF8F2" } : {}}
              >
                <span className="relative w-7 h-7 flex flex-col justify-center items-center">
                  <span
                    className={`block absolute h-1 w-7 rounded-full bg-orange-500 transition-all duration-300 ease-in-out ${
                      mobileMenuOpen ? "rotate-45 top-3.5" : "top-2"
                    }`}
                  ></span>
                  <span
                    className={`block absolute h-1 w-7 rounded-full bg-orange-500 transition-all duration-300 ease-in-out ${
                      mobileMenuOpen ? "opacity-0 left-3.5" : "top-3.5"
                    }`}
                  ></span>
                  <span
                    className={`block absolute h-1 w-7 rounded-full bg-orange-500 transition-all duration-300 ease-in-out ${
                      mobileMenuOpen ? "-rotate-45 top-3.5" : "top-5"
                    }`}
                  ></span>
                </span>
              </button>
              <a
                href="#"
                className="hidden sm:flex bg-gradient-to-r from-orange-500 to-yellow-400 text-white px-5 sm:px-7 py-2 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-200 text-base ml-2 sm:ml-4 focus:outline-none focus:ring-4 focus:ring-orange-200"
              >
                Download App
              </a>
            </nav>
            {/* Mobile Menu Overlay */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ y: "-100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.32 }}
                  className="absolute left-0 right-0 top-full z-50 md:hidden flex flex-col items-center"
                  style={{ pointerEvents: "auto" }}
                >
                  <div className="w-full bg-[#FFF8F2] border-b-2 border-orange-200 rounded-b-2xl shadow-none flex flex-col items-center">
                    <nav className="flex flex-col items-center gap-6 w-full py-6">
                      <a
                        href="#rewards"
                        className="w-full text-center py-4 rounded-xl hover:bg-orange-100 font-bold text-gray-800 text-xl transition-all duration-200"
                        onClick={handleNavClick}
                      >
                        Rewards
                      </a>
                      <a
                        href="#refer"
                        className="w-full text-center py-4 rounded-xl hover:bg-orange-100 font-bold text-gray-800 text-xl transition-all duration-200"
                        onClick={handleNavClick}
                      >
                        Refer & Earn
                      </a>
                      <a
                        href="#why-choose"
                        className="w-full text-center py-4 rounded-xl hover:bg-orange-100 font-bold text-gray-800 text-xl transition-all duration-200"
                        onClick={handleNavClick}
                      >
                        Why Choose
                      </a>
                      <a
                        href="#partners"
                        className="w-full text-center py-4 rounded-xl hover:bg-orange-100 font-bold text-gray-800 text-xl transition-all duration-200"
                        onClick={handleNavClick}
                      >
                        Partners
                      </a>
                      <a
                        href="#faq"
                        className="w-full text-center py-4 rounded-xl hover:bg-orange-100 font-bold text-gray-800 text-xl transition-all duration-200"
                        onClick={handleNavClick}
                      >
                        FAQ
                      </a>
                    </nav>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>
      <div className="h-[72px] md:h-[80px] m-0 p-0" />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full bg-gradient-to-br from-orange-500 via-orange-400 to-yellow-300 px-4 pt-2 pb-24 overflow-hidden flex flex-col md:flex-row items-center justify-center min-h-[60vh] -mt-2"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 w-full">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 flex flex-col items-center md:items-start text-center md:text-left"
          >
            <span className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm shadow mt-4">
              🎉 New: Instant Cashback Feature!
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-2xl leading-tight mb-6">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-yellow-200 to-yellow-100 bg-clip-text text-transparent">
                CASHPAY
              </span>
            </h1>
            <div className="flex flex-col items-start">
              <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mb-0 leading-relaxed">
                Earn real rewards by playing games, completing surveys, and
                inviting friends.
                <br />
                Redeem your earnings with UPI, PayPal, or gift cards. It's easy
                and fun!
              </p>
              {/* Play Store image right below description, no gap and bigger size */}
              <div className="flex justify-start mt-0 mb-0">
                <img
                  src="/play_store.png"
                  alt="Google Play"
                  width="210"
                  height="64"
                  className="object-contain"
                />
              </div>
              {/* Happy Users Stat with no top margin */}
              <div className="flex items-center gap-3 mt-0">
                <span className="flex items-center gap-2 bg-white/90 px-6 py-3 rounded-full text-lg font-bold shadow backdrop-blur-sm">
                  {/* Multiple people icons in a circle */}
                  <span className="relative flex items-center w-14 h-9">
                    {/* Left person */}
                    <span className="absolute left-0 z-10 w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-orange-400 shadow border-2 border-white">
                      <svg
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 10a4 4 0 100-8 4 4 0 000 8zm-6 8a6 6 0 1112 0H4z" />
                      </svg>
                    </span>
                    {/* Center person */}
                    <span className="absolute left-3 z-20 w-7 h-7 rounded-full bg-orange-200 flex items-center justify-center text-orange-500 shadow border-2 border-white">
                      <svg
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 10a4 4 0 100-8 4 4 0 000 8zm-6 8a6 6 0 1112 0H4z" />
                      </svg>
                    </span>
                    {/* Right person */}
                    <span className="absolute left-6 z-10 w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-orange-400 shadow border-2 border-white">
                      <svg
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 10a4 4 0 100-8 4 4 0 000 8zm-6 8a6 6 0 1112 0H4z" />
                      </svg>
                    </span>
                  </span>
                  <span className="text-orange-600">50,000+</span>{" "}
                  <span className="font-medium text-gray-700">Happy Users</span>
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* सभी बटन हटा दिए गए */}
            </div>
          </motion.div>
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex-1 flex justify-center items-center relative mt-0"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-3xl blur-2xl opacity-30 scale-110"></div>
              <motion.img
                src="/1000237258-CKu23zrA-Photoroom.png"
                alt="CashPay App Preview"
                width={380}
                height={650}
                className="relative z-10 drop-shadow-2xl"
                animate={{ y: [0, -18, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* See CashPay in Action Section */}
      <motion.section
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-white py-20 flex flex-col items-center justify-center"
      >
        <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-12 px-4">
          {/* Carousel Images on the left */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center md:items-start md:w-1/2"
          >
            {(() => {
              const images = [
                "/1000237258-CKu23zrA.webp",
                "/1000237260-DZVukckH.webp",
                "/invite_friend.webp",
              ];
              const [current, setCurrent] = useState(0);
              useEffect(() => {
                const interval = setInterval(() => {
                  setCurrent((prev) => (prev + 1) % images.length);
                }, 5000);
                return () => clearInterval(interval);
              }, []);
              return (
                <Image
                  src={images[current]}
                  alt={`App Screenshot ${current + 1}`}
                  width={320}
                  height={480}
                  className="rounded-2xl shadow-xl object-cover border-4 border-white transition-all duration-700"
                  priority
                />
              );
            })()}
          </motion.div>
          {/* Description on the right */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center md:items-start md:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 text-center md:text-left">
              See CashPay in <span className="text-orange-500">Action</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 text-center md:text-left max-w-xl">
              Dive into the world of gaming rewards! CashPay lets you earn real
              money and prizes by playing your favorite games, completing fun
              challenges, and leveling up your skills. Compete, win, and get
              rewarded instantly—gaming has never been this rewarding!
            </p>
            <ul className="space-y-4 mb-8 w-full max-w-md">
              <li className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 text-white text-xl font-bold shadow">
                  🕹️
                </span>
                <span className="text-gray-800 font-semibold">
                  Play & Win Real Rewards
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 text-white text-xl font-bold shadow">
                  ⚡
                </span>
                <span className="text-gray-800 font-semibold">
                  Daily Gaming Challenges
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 text-white text-xl font-bold shadow">
                  🏆
                </span>
                <span className="text-gray-800 font-semibold">
                  Compete on Leaderboards
                </span>
              </li>
            </ul>
            <motion.a
              whileHover={{
                scale: 1.08,
                boxShadow: "0 8px 32px 0 rgba(255,144,0,0.18)",
              }}
              whileTap={{ scale: 0.96 }}
              href="#"
              className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white px-8 py-4 rounded-full font-bold shadow hover:shadow-lg transition-all duration-200 text-lg mt-4 focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
              Download App
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      {/* Refer & Earn Section */}
      <motion.section
        id="refer"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-gradient-to-br from-white via-yellow-50 to-orange-50 py-24 flex flex-col items-center justify-center relative overflow-hidden"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12 text-center">
          <span className="text-orange-500">Refer & Earn</span> with CashPay
        </h2>
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 px-4">
          {/* Left: Text Content without Card */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex flex-col items-center md:items-end justify-center"
          >
            <div className="w-full max-w-md mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">🎁</span> Refer & Earn
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Invite your friends to join CashPay and unlock exclusive rewards
                together! The more friends you refer, the more you earn. Start
                building your earning network in just a few easy steps:
              </p>
              <ol className="mb-8 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 text-white text-base font-bold shadow">
                    1
                  </span>
                  <span className="text-gray-800">
                    Copy your unique referral link
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 text-white text-base font-bold shadow">
                    2
                  </span>
                  <span className="text-gray-800">
                    Share it with friends & family
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 text-white text-base font-bold shadow">
                    3
                  </span>
                  <span className="text-gray-800">
                    Earn bonus rewards when they join & start earning
                  </span>
                </li>
              </ol>
              <motion.button
                whileHover={{
                  scale: 1.07,
                  boxShadow: "0 8px 32px 0 rgba(255,144,0,0.18)",
                }}
                whileTap={{ scale: 0.96 }}
                className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-2xl transition-all duration-200 text-base focus:outline-none focus:ring-4 focus:ring-orange-300 w-full"
              >
                Copy Referral Link
              </motion.button>
            </div>
          </motion.div>
          {/* Right: Image without Card */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 flex items-center justify-center"
          >
            <Image
              src="/refer.png"
              alt="Refer & Earn"
              width={480}
              height={380}
              className="object-contain mx-auto"
              priority
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Why Choose CashPay Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        id="why-choose"
        className="w-full bg-gray-50 py-20"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Why Choose <span className="text-orange-500">CashPay</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover the reasons why millions trust CashPay for fast, secure,
              and rewarding payments every day. Experience the difference today.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                ),
                title: "Bank-Level Security",
                description:
                  "Your transactions are protected with military-grade encryption and multi-layer security protocols.",
                color: "bg-blue-500",
                bgColor: "bg-blue-50",
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                ),
                title: "Play & Earn",
                description:
                  "Play 200+ free games and earn points for every minute you play. From puzzle games to action adventures, there's something for everyone.",
                color: "bg-yellow-500",
                bgColor: "bg-yellow-50",
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                ),
                title: "Complete Surveys",
                description:
                  "Share your opinions through quick surveys and earn rewards. Your feedback helps improve products and services while you get paid.",
                color: "bg-orange-500",
                bgColor: "bg-orange-50",
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
                title: "Invite Friends",
                description:
                  "Earn bonus rewards by inviting your friends to join CashPay. The more friends you invite, the more you earn together.",
                color: "bg-pink-500",
                bgColor: "bg-pink-50",
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                ),
                title: "Multiple Redemption Options",
                description:
                  "Redeem your earnings through UPI, PayPal, or choose from hundreds of gift cards from your favorite brands.",
                color: "bg-green-500",
                bgColor: "bg-green-50",
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                ),
                title: "Fast Payouts",
                description:
                  "Get your rewards quickly with instant payouts. No waiting periods - your earnings are available when you need them.",
                color: "bg-blue-500",
                bgColor: "bg-blue-50",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className={`${feature.bgColor} rounded-2xl shadow-lg p-8 hover:shadow-xl transform hover:scale-105 transition-all duration-300 group`}
              >
                <div
                  className={`${feature.color} text-white rounded-full p-4 mb-6 w-fit group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-bold text-xl mb-4 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Rewards Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        id="rewards"
        className="w-full bg-gradient-to-br from-orange-400 to-yellow-200 py-20"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-1/2 p-8 lg:p-12">
                <div className="mb-6">
                  <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    💰 REWARD SYSTEM
                  </span>
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                  The Real <span className="text-orange-500">Rewarding</span>{" "}
                  Experience
                </h3>

                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  Earn real rewards and bonuses every time you use CashPay. Our
                  innovative reward system ensures you get maximum value from
                  every transaction. The more you use, the more you earn!
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="text-center p-4 bg-orange-50 rounded-xl">
                    <div className="text-2xl font-bold text-orange-500">5%</div>
                    <div className="text-sm text-gray-600">Cashback Rate</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-xl">
                    <div className="text-2xl font-bold text-yellow-500">
                      $50
                    </div>
                    <div className="text-sm text-gray-600">Sign-up Bonus</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-8">
                  {[
                    { icon: "🎁", text: "Daily Bonuses" },
                    { icon: "💳", text: "Cashback" },
                    { icon: "🎯", text: "Exclusive Offers" },
                    { icon: "🏆", text: "VIP Rewards" },
                  ].map((badge, index) => (
                    <span
                      key={index}
                      className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2"
                    >
                      <span>{badge.icon}</span>
                      {badge.text}
                    </span>
                  ))}
                </div>

                <button className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Start Earning Rewards
                </button>
              </div>

              <div className="lg:w-1/2 p-8 flex justify-center">
                <Image
                  src="/cashback.png"
                  alt="Reward"
                  width={480}
                  height={360}
                  className="object-contain mx-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Redeem Your Rewards Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-white py-20"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-10 text-center">
            Redeem Your <span className="text-orange-500">Rewards</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            {/* UPI Option */}
            <div className="flex flex-col items-center bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl shadow-lg p-8">
              <img
                src="/upi.png"
                alt="UPI"
                className="w-16 h-16 mb-4 rounded-lg bg-white p-2 shadow"
              />
              <div className="font-bold text-lg text-gray-800 mb-2">UPI</div>
              <div className="text-gray-600 text-center">
                Instant transfer to your UPI ID. Fast, secure, and widely
                accepted in India.
              </div>
            </div>
            {/* PayPal Option */}
            <div className="flex flex-col items-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-8">
              <img
                src="/PayPal.svg"
                alt="PayPal"
                className="w-16 h-16 mb-4 rounded-full bg-white p-2 shadow"
              />
              <div className="font-bold text-lg text-gray-800 mb-2">PayPal</div>
              <div className="text-gray-600 text-center">
                Withdraw your earnings to your PayPal account. Global, safe, and
                easy.
              </div>
            </div>
            {/* Gift Cards Option */}
            <div className="flex flex-col items-center bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl shadow-lg p-8">
              <img
                src="/play_store.png"
                alt="Gift Cards"
                className="w-16 h-16 mb-4 rounded-lg bg-white p-2 shadow"
              />
              <div className="font-bold text-lg text-gray-800 mb-2">
                Gift Cards
              </div>
              <div className="text-gray-600 text-center">
                Choose from a wide range of gift cards for shopping, gaming, and
                more.
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        id="how-it-works"
        className="w-full bg-gray-900 py-20"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              How It <span className="text-orange-400">Works</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Get started with CashPay in just three simple steps. It's that
              easy to begin your journey towards smarter payments and instant
              rewards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                step: "01",
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                ),
                title: "Download & Install",
                description:
                  "Get the CashPay app from App Store or Google Play. Quick installation process takes less than 2 minutes.",
                color: "bg-orange-500",
              },
              {
                step: "02",
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                ),
                title: "Sign Up & Verify",
                description:
                  "Create your secure account with just your phone number. Complete KYC verification to unlock all features.",
                color: "bg-yellow-500",
              },
              {
                step: "03",
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
                title: "Start Earning",
                description:
                  "Begin making transactions, invite friends, and watch your rewards grow. Withdraw earnings anytime!",
                color: "bg-green-500",
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-gray-800 rounded-2xl shadow-xl p-8 hover:bg-gray-750 transition-all duration-300 group h-full">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`${step.color} text-white rounded-full p-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {step.icon}
                    </div>
                    <span className="text-4xl font-bold text-gray-600">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="font-bold text-xl mb-4 text-white">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connection Line */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 z-10"></div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="#"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
              Ready to Start Earning?
            </a>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-white py-16"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Trusted by Millions Worldwide
            </h3>
            <p className="text-gray-600">
              Real numbers from real users who trust CashPay
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "4M+", label: "Active Users", icon: "👥" },
              { number: "$15M+", label: "Rewards Paid", icon: "💰" },
              { number: "4.7", label: "App Rating", icon: "⭐" },
              { number: "38K+", label: "Reviews", icon: "📝" },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 mb-4 group-hover:shadow-lg transition-all duration-300">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl lg:text-4xl font-bold text-orange-500 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-8 py-3 rounded-full font-semibold shadow hover:bg-blue-200 transform hover:scale-105 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              View Detailed Statistics
            </a>
          </div>
        </div>
      </motion.section>

      {/* Partners Section */}
      <motion.section
        id="partners"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-gray-50 py-16"
      >
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-2">
            Trusted Partners & Integrations
          </h2>
          <p className="text-gray-500 mb-8">
            Working with industry leaders to provide you the best service
          </p>
          <div className="overflow-hidden w-full">
            <div
              className="flex animate-marquee-continuous gap-16 items-center justify-center whitespace-nowrap"
              style={{ minWidth: "100%" }}
            >
              {/* First set of logos */}
              <Image
                src="/yoursponsers.webp"
                alt="Partner 1"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
              <Image
                src="/yoursponsers1.webp"
                alt="Partner 2"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
              <Image
                src="/yoursponsers2.webp"
                alt="Partner 3"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
              <Image
                src="/yoursponsers3.webp"
                alt="Partner 4"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
              {/* Duplicate set for seamless loop */}
              <Image
                src="/yoursponsers.webp"
                alt="Partner 1"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
              <Image
                src="/yoursponsers1.webp"
                alt="Partner 2"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
              <Image
                src="/yoursponsers2.webp"
                alt="Partner 3"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
              <Image
                src="/yoursponsers3.webp"
                alt="Partner 4"
                width={120}
                height={48}
                className="object-contain h-12 w-auto inline-block"
              />
            </div>
          </div>
        </div>
      </motion.section>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          animation: marquee 18s linear infinite;
        }
        @keyframes marquee-continuous {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee-continuous {
          animation: marquee-continuous 10s linear infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* System Requirements & Privacy Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-gradient-to-br from-blue-50 via-white to-green-50 py-24"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* System Requirements */}
            <div className="bg-white/90 rounded-2xl p-10 shadow-xl border border-blue-100 flex flex-col h-full">
              <h3 className="text-2xl font-extrabold text-gray-800 mb-2">
                System Requirements
              </h3>
              <p className="text-gray-600 mb-6">
                CashPay is designed to work smoothly on most Android devices.
                Check the minimum requirements below.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-500 text-2xl">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <rect
                        x="6"
                        y="3"
                        width="12"
                        height="18"
                        rx="2"
                        strokeWidth="2"
                      />
                      <circle cx="12" cy="17" r="1" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-bold text-gray-800">Android 5.0+</div>
                    <div className="text-gray-500 text-sm">
                      Compatible with Android 5.0 (API level 21) and above
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-500 text-2xl">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <rect
                        x="3"
                        y="7"
                        width="18"
                        height="10"
                        rx="2"
                        strokeWidth="2"
                      />
                      <rect x="7" y="11" width="2" height="2" rx="1" />
                      <rect x="15" y="11" width="2" height="2" rx="1" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-bold text-gray-800">50 MB Storage</div>
                    <div className="text-gray-500 text-sm">
                      Minimal storage space required for installation
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-500 text-2xl">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 20v-2M6.93 17.07A8 8 0 0112 4a8 8 0 015.07 13.07"
                        strokeWidth="2"
                      />
                      <circle cx="12" cy="12" r="4" strokeWidth="2" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-bold text-gray-800">
                      Internet Connection
                    </div>
                    <div className="text-gray-500 text-sm">
                      Stable internet connection for earning activities
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-500 text-2xl">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M17 7a5 5 0 00-10 0v2a5 5 0 0010 0V7z"
                        strokeWidth="2"
                      />
                      <rect
                        x="7"
                        y="13"
                        width="10"
                        height="6"
                        rx="2"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="font-bold text-gray-800">Secure Device</div>
                    <div className="text-gray-500 text-sm">
                      Non-rooted device recommended for security
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Privacy & Security */}
            <div className="bg-white/90 rounded-2xl p-10 shadow-xl border border-green-100 flex flex-col h-full">
              <h3 className="text-2xl font-extrabold text-gray-800 mb-2">
                Privacy & Security
              </h3>
              <p className="text-gray-600 mb-6">
                Your privacy and security are our top priorities. We implement
                industry-leading security measures to protect your data.
              </p>
              <ul className="mb-6 space-y-3 pl-4 list-disc text-orange-500">
                <li className="text-gray-700">
                  End-to-end encryption for all transactions
                </li>
                <li className="text-gray-700">
                  No personal data shared with third parties
                </li>
                <li className="text-gray-700">
                  Secure payment processing with bank-level security
                </li>
                <li className="text-gray-700">
                  Regular security audits and updates
                </li>
                <li className="text-gray-700">GDPR compliant data handling</li>
                <li className="text-gray-700">
                  Optional biometric authentication
                </li>
              </ul>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <div>
                  <div className="font-bold text-green-700">
                    Verified & Trusted
                  </div>
                  <div className="text-green-700 text-sm">
                    CashPay is verified by Google Play Protect and follows all
                    security guidelines for financial applications.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        id="faq"
        className="w-full bg-gray-50 py-20"
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Frequently Asked{" "}
              <span className="text-orange-500">Questions</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Find answers to common questions about CashPay. Can't find what
              you're looking for? Contact our support team.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "Is CashPay free to use?",
                answer:
                  "Yes, CashPay is completely free to download and use. There are no hidden fees or subscription charges. You can start earning rewards immediately after signing up.",
              },
              {
                question: "How quickly can I withdraw my earnings?",
                answer:
                  "Withdrawals are processed instantly in most cases. Some payment methods may take a few hours or up to 1 business day depending on your bank or provider.",
              },
              {
                question: "Is my personal data safe with CashPay?",
                answer:
                  "Absolutely. We use end-to-end encryption and never share your personal data with third parties. Your privacy and security are our top priorities.",
              },
              {
                question: "What is the minimum withdrawal amount?",
                answer:
                  "The minimum withdrawal amount depends on the payment method you choose. For most options, it is as low as ₹10 or $1.",
              },
              {
                question: "How do I earn points faster?",
                answer:
                  "You can earn points faster by playing more games, completing daily tasks, participating in special events, and inviting friends to join CashPay.",
              },
              {
                question: "Can I use CashPay on multiple devices?",
                answer:
                  "Yes, you can securely log in to your CashPay account on multiple devices. All your data and rewards will sync automatically.",
              },
              {
                question: "What happens if I don't use the app for a while?",
                answer:
                  "Your account and rewards remain safe. However, some offers or bonuses may expire if not used within their validity period. We recommend checking the app regularly for new opportunities.",
              },
              {
                question: "How do I contact customer support?",
                answer:
                  "You can reach our support team anytime via the in-app chat, email (support@cashpay.com), or through the help section in the app.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <details className="group">
                  <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-200">
                    <h3 className="font-semibold text-lg text-gray-800 pr-4">
                      {faq.question}
                    </h3>
                    <svg
                      className="w-6 h-6 text-orange-500 transform group-open:rotate-180 transition-transform duration-200 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-orange-600 transform hover:scale-105 transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              Still Have Questions?
            </a>
          </div>
        </div>
      </motion.section>

      {/* Final CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-gradient-to-br from-orange-500 via-yellow-500 to-orange-400 py-20"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Transform Your{" "}
              <span className="text-yellow-200">Financial Life</span>?
            </h2>

            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Join millions of users who have already discovered the power of
              CashPay. Start earning rewards, making instant payments, and
              taking control of your finances today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <a
                href="#"
                className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:bg-gray-800 transform hover:scale-105 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                Download for iOS
              </a>

              <a
                href="#"
                className="flex items-center gap-3 bg-green-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                Get it on Google Play
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Free to Download
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                $50 Sign-up Bonus
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Instant Rewards
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                24/7 Support
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="w-full bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl p-2">
                  <span className="text-2xl font-bold">C</span>
                </div>
                <span className="text-2xl font-bold">CashPay</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Earn real rewards by playing games, completing surveys, and
                inviting friends. Your trusted companion for earning money
                through fun activities.
              </p>
              <div className="flex gap-4">
                {[
                  {
                    icon: "<svg class='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'><path d='M7.75 2A5.75 5.75 0 002 7.75v8.5A5.75 5.75 0 007.75 22h8.5A5.75 5.75 0 0022 16.25v-8.5A5.75 5.75 0 0016.25 2h-8.5zm0 1.5h8.5A4.25 4.25 0 0120.5 7.75v8.5A4.25 4.25 0 0116.25 20.5h-8.5A4.25 4.25 0 013.5 16.25v-8.5A4.25 4.25 0 017.75 3.5zm4.25 2.75a3.25 3.25 0 100 6.5 3.25 3.25 0 000-6.5zm0 1.5a1.75 1.75 0 110 3.5 1.75 1.75 0 010-3.5zm-5.25 9.25a5.75 5.75 0 0110.5 0v.25a.75.75 0 01-1.5 0v-.25a4.25 4.25 0 00-7.5 0v.25a.75.75 0 01-1.5 0v-.25z'/></svg>",
                    href: "#",
                  },
                  {
                    icon: "<svg class='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'><path d='M22.46 6c-.77.35-1.6.59-2.47.7a4.3 4.3 0 001.88-2.37 8.59 8.59 0 01-2.72 1.04A4.28 4.28 0 0016.11 4c-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.1.99C7.69 8.99 4.07 7.13 1.64 4.16c-.37.64-.58 1.38-.58 2.17 0 1.5.76 2.82 1.92 3.6a4.28 4.28 0 01-1.94-.54v.05c0 2.1 1.5 3.85 3.5 4.25-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.7 2.1 2.94 3.95 2.97A8.6 8.6 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.7 8.7 0 0024 4.59a8.5 8.5 0 01-2.54.7z'/></svg>",
                    href: "#",
                  },
                  {
                    icon: "<svg class='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'><path d='M12 2.16c-5.47 0-9.84 4.37-9.84 9.84 0 4.35 3.13 7.97 7.22 8.74v-6.18h-2.17v-2.56h2.17V9.41c0-2.15 1.3-3.33 3.23-3.33.94 0 1.92.17 1.92.17v2.11h-1.08c-1.07 0-1.4.67-1.4 1.36v1.64h2.38l-.38 2.56h-2v6.18c4.09-.77 7.22-4.39 7.22-8.74 0-5.47-4.37-9.84-9.84-9.84z'/></svg>",
                    href: "#",
                  },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="bg-gray-800 hover:bg-orange-500 rounded-full p-3 transition-colors duration-300 transform hover:scale-110"
                    dangerouslySetInnerHTML={{ __html: social.icon }}
                  />
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { text: "Features", href: "#features" },
                  { text: "How It Works", href: "#how-it-works" },
                  { text: "Screenshots", href: "#screenshots" },
                  { text: "Testimonials", href: "#testimonials" },
                  { text: "FAQ", href: "#faq" },
                ].map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition-colors duration-200"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Legal & Support</h4>
              <ul className="space-y-3">
                {[
                  { text: "Privacy Policy", href: "#privacy" },
                  { text: "Terms of Service", href: "#terms" },
                  { text: "Contact Us", href: "#contact" },
                  { text: "Support Center", href: "#support" },
                  { text: "Refund Policy", href: "#refund" },
                ].map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition-colors duration-200"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <hr className="border-gray-800 my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row gap-4 items-center text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-orange-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 12H8m8 0a4 4 0 11-8 0 4 4 0 018 0zm-4 4v4m0 0H8m4 0h4"
                  />
                </svg>
                <span>support@cashpay.com</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-orange-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657A8 8 0 013.343 2.343 8 8 0 0116.657 17.657z"
                  />
                </svg>
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
            <a
              href="#"
              className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Download on Google Play
            </a>
          </div>
          <div className="text-center text-gray-500 text-sm mt-8">
            © 2025 CashPay. All rights reserved. Made with{" "}
            <span className="text-red-500">♥</span> for earning enthusiasts.
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            onClick={() => {
              setArrowAnim(true);
              setTimeout(() => {
                setArrowAnim(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }, 250);
            }}
            className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-orange-500 to-yellow-400 text-white rounded-full p-4 shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300"
            aria-label="Back to top"
            style={{ outline: "none" }}
          >
            <motion.svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={
                arrowAnim ? { y: -24, opacity: 0 } : { y: 0, opacity: 1 }
              }
              transition={{
                type: "spring",
                stiffness: 600,
                damping: 20,
                duration: 0.25,
              }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </motion.svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Loading Overlay (if needed) */}
      {false && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading CashPay...</p>
          </div>
        </div>
      )}

      {/* Cookie Consent Banner */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-40 transform translate-y-full transition-transform duration-300"
        id="cookie-banner"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm">
              We use cookies to enhance your experience and analyze our traffic.
              <a href="#" className="text-orange-400 hover:underline ml-1">
                Learn more
              </a>
            </p>
          </div>
          <div className="flex gap-3">
            <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm transition-colors duration-200">
              Decline
            </button>
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg text-sm transition-colors duration-200">
              Accept All
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {false && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden">
          <div className="bg-white h-full w-80 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl p-2">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold text-gray-800">CashPay</span>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <nav className="space-y-4">
              {[
                { text: "Features", href: "#features" },
                { text: "How It Works", href: "#how-it-works" },
                { text: "Rewards", href: "#rewards" },
                { text: "FAQ", href: "#faq" },
                { text: "Support", href: "#support" },
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors duration-200"
                >
                  {link.text}
                </a>
              ))}
            </nav>

            <div className="mt-8 space-y-3">
              <button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-3 rounded-xl font-semibold shadow-lg">
                Download Now
              </button>
              <button className="w-full border-2 border-orange-500 text-orange-500 py-3 rounded-xl font-semibold hover:bg-orange-50 transition-colors duration-200">
                Learn More
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {false && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">Welcome to CashPay!</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
