"use client";

import React, { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { motion, AnimatePresence } from "framer-motion";
import HeartTrail from "../src/components/HeartTrail";
import MemoryBook from "../src/components/MemoryBook";

export default function Home() {
  const bookRef = useRef<any>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [currentMemory, setCurrentMemory] = useState(1);
  const [showPopup, setShowPopup] = useState(false);
  const [dodgeMode, setDodgeMode] = useState(false);
  const [screen, setScreen] = useState(1);
  const [showAngry, setShowAngry] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);
  const [badPos, setBadPos] = useState({ x: 0, y: 0 });
  const [showQueenPopup, setShowQueenPopup] = useState(false);
  const [noPos, setNoPos] = useState({
    x: 0,
    y: 0,
  });

  const angryGifs = ["/angry 1.gif", "/angry 2.gif", "/angry 3.gif"];

  const randomAngry = angryGifs[Math.floor(Math.random() * angryGifs.length)];

  const questions = [
    {
      question: "Who is bes?t? ",
      options: ["me️", "aryan"],
      correct: 0,
    },
    {
      question: "aap mujhse kitna pyaar krte h?",
      options: ["bhut jyada", "bilkul nhi"],
      correct: 0,
    },
    {
      question: "Who gets angry first? 😆",
      options: ["You 😜", "Me 😇"],
      correct: 0,
    },
    {
      question: "Best Couple? 💖",
      options: ["Us ❤️", "Others 😒"],
      correct: 0,
    },
    {
      question: "meri yaad aai inn 40 din me ?",
      options: ["Yes 😍", "No 😭"],
      correct: 0,
    },
    {
      question: "kya main aapko jor se hug kr skta hu ?",
      options: ["Of Course ❤️", "Never 😒"],
      correct: 0,
    },
    {
      question: "Who Loves More? 😘",
      options: ["me", "someone else"],
      correct: 0,
    },
    {
      question: "Stay Forever? 💍",
      options: ["Forever ❤️", "Maybe 😭"],
      correct: 0,
    },
    {
      question: "Favorite Person? 🥰",
      options: ["You ❤️", "someone else"],
      correct: 0,
    },
    {
      question: "Do You Love Me? 💖",
      options: ["Yes ❤️", "No 😭"],
      correct: 0,
    },
  ];
  const currentQ = questions[currentQuestion];
  const handleBadHover = () => {
    setBadPos({
      x: Math.random() * 300 - 150,
      y: Math.random() * 200 - 100,
    });
  };
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (screen === 10) {
      setTimeout(() => {
        setFadeOut(true);
      }, 5000);
    }
  }, [screen]);
  const handleAnswer = (index: number) => {
    const q = questions[currentQuestion];

    if (index === q.correct) {
      setShowConfetti(true);
      setShowCorrect(true);

      setTimeout(() => {
        setShowCorrect(false);
        setShowConfetti(false);

        if (currentQuestion === questions.length - 1) {
          setShowQueenPopup(true);
        } else {
          setCurrentQuestion((prev) => prev + 1);
        }
      }, 1800);
    } else {
      setShowAngry(true);

      setTimeout(() => {
        setShowAngry(false);
      }, 2500);
    }
  };
  const handleMusic = async () => {
    if (!audio) {
      const bgMusic = new Audio("/music.mp3");

      bgMusic.volume = 1.0;
      bgMusic.loop = true;

      await bgMusic.play();

      setAudio(bgMusic);
      setIsPlaying(true);
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      await audio.play();
      setIsPlaying(true);
    }
  };
  const fullLetter = `
प्रिय प्रीति जी,

आप मेरे जीवन की वह खूबसूरत रोशनी हैं जिसने मेरे अंधेरे दिनों को उजाले में बदल दिया।

आपके आने के बाद मेरी ज़िंदगी में खुशियाँ, सुकून और नई उम्मीदें आई हैं। जहाँ पहले मैं उदासी और निराशा से घिरा रहता था, वहीं आज आपके साथ होने से हर दिन मुस्कान और उत्साह से भरा हुआ लगता है।

आपका स्वभाव, आपकी समझदारी और आपका साथ मेरे लिए अनमोल है। आप हमेशा मेरा हौसला बढ़ाती हैं और मुझे बेहतर इंसान बनने की प्रेरणा देती हैं।

आपकी वजह से मेरा आत्मविश्वास बढ़ा है, और लोग भी मुझे पहले से अधिक पसंद करने लगे हैं।

आप मेरे जीवन की सबसे सुंदर और सबसे खास व्यक्ति हैं। आपका सम्मान, आपकी खुशियाँ और आपकी मुस्कान मेरे लिए बहुत मायने रखती हैं।

आपका दिल से धन्यवाद, प्रीति जी, कि आपने मेरे जीवन को इतना खूबसूरत बना दिया।

मैं आपके साथ और आपके सहयोग के लिए सदैव आभारी रहूँगा।

धन्यवाद। ❤️
`;

  const [typedLetter, setTypedLetter] = useState("");

  useEffect(() => {
    if (screen !== 4) return;

    setTypedLetter("");

    let i = 0;

    const interval = setInterval(() => {
      setTypedLetter(fullLetter.slice(0, i));

      i++;

      if (i > fullLetter.length) {
        clearInterval(interval);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [screen]);

  const handleNoHover = () => {
    if (!dodgeMode) {
      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
        setDodgeMode(true);
      }, 2000);

      return;
    }

    setNoPos({
      x: Math.random() * 350 - 175,
      y: Math.random() * 200 - 100,
    });
  };

  return (
    <>
      {fadeOut && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black z-[999]"
        />
      )}
      {showQueenPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 border border-yellow-400 rounded-3xl p-8 text-center max-w-md"
          >
            <h1 className="text-4xl font-bold text-yellow-300 mb-3">
              👑 Congratulations 👑
            </h1>

            <p className="text-white text-lg leading-relaxed">
              You crossed all obstacles 💖
              <br />
              And won the...
            </p>

            <h2 className="text-2xl font-bold text-pink-300 mt-4">
              Crown Of A Queen 👑
            </h2>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setShowQueenPopup(false);
                setScreen(8);
              }}
              className="mt-6 px-8 py-3 rounded-full bg-pink-500 text-white font-bold"
            >
              Continue ❤️
            </motion.button>
          </motion.div>
        </motion.div>
      )}
      {showAngry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-red-900/80 backdrop-blur-md"
        >
          <div className="text-center">
            <div className="text-7xl mb-3">😡😡😡</div>

            <img
              src={randomAngry}
              alt="angry"
              className="w-56 mx-auto rounded-2xl"
            />

            <h2 className="text-3xl font-bold text-white mt-4">
              Wrong Answer 😤
            </h2>

            <p className="text-pink-100 mt-2">Madam ji dhyan se sochiye 😒</p>
          </div>
        </motion.div>
      )}
      <HeartTrail />
      {showConfetti && <Confetti />}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 text-center">
            <img
              src="/cry.gif"
              alt="crying"
              className="w-40 mx-auto rounded-xl mb-4"
            />

            <h2 className="text-white text-2xl font-bold">🥺 Sach me No?</h2>

            <p className="text-pink-200 mt-2">Ek baar aur soch lo...</p>
          </div>
        </div>
      )}

      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-950 via-black to-pink-900">
        <button
          onClick={handleMusic}
          className="fixed top-5 right-5 z-50 px-4 py-2 rounded-full bg-pink-500 text-white shadow-xl hover:scale-110 transition"
        >
          {isPlaying ? "🔇 Pause" : "🎵 Music"}
        </button>

        <div className="glass-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 text-center shadow-2xl w-[90%] max-w-md">
          {screen === 1 && (
            <AnimatePresence mode="wait">
              <motion.div
                key="screen1"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl font-bold text-white mb-6">
                  💖 Surprise
                </h1>

                <button
                  onClick={() => setScreen(2)}
                  className="px-8 py-3 rounded-full bg-pink-500 hover:bg-pink-400 transition text-white font-semibold"
                >
                  Open
                </button>
              </motion.div>
            </AnimatePresence>
          )}
          {/* SCREEN 2 */}
          {screen === 2 && (
            <AnimatePresence mode="wait">
              <motion.div
                key="screen2"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl font-bold text-white mb-6">
                  Do you love me ❤️
                </h1>

                <div className="flex gap-4 justify-center items-center relative">
                  <button
                    onClick={() => {
                      setShowConfetti(true);

                      setTimeout(() => {
                        setShowConfetti(false);
                        setTimeout(() => setScreen(3), 300);
                      }, 3500);
                    }}
                    className="px-6 py-2 rounded-full bg-green-500 text-white"
                  >
                    Yes ❤️
                  </button>

                  <button
                    onMouseEnter={handleNoHover}
                    style={{
                      transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                      transition: "all 0.35s ease",
                    }}
                    className="px-6 py-2 rounded-full bg-red-500 text-white"
                  >
                    No 😭
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
          <AnimatePresence mode="wait">
            {screen === 3 && (
              <motion.div
                key="screen3"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
              >
                <h1 className="text-3xl text-white font-bold mb-4">
                  ✨ What I Think About You ✨
                </h1>

                <p className="text-pink-200 mb-6">
                  There are some things I always wanted to tell you...
                </p>

                <button
                  onClick={() => setScreen(4)}
                  className="mt-6 px-6 py-2 rounded-full bg-pink-500 text-white"
                >
                  📨 Read letter
                </button>
              </motion.div>
            )}
            {/* SCREEN 4 */}
            {screen === 4 && (
              <motion.div
                key="screen4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-3xl"
              >
                <motion.h1
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-4xl font-bold text-white text-center mb-6"
                >
                  💌 A Letter For You
                </motion.h1>

                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 text-white max-h-[500px] overflow-y-auto shadow-2xl">
                  <pre className="whitespace-pre-wrap font-sans leading-8 text-lg">
                    {typedLetter}
                  </pre>
                </div>

                <div className="flex justify-center mt-8">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setScreen(5)}
                    className="px-8 py-3 rounded-full bg-pink-500 text-white font-bold"
                  >
                    View Memories 📸
                  </motion.button>
                </div>
              </motion.div>
            )}
            {/* SCREEN 5 */}
            {screen === 5 && (
              <motion.div
                key="screen5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h1 className="text-3xl text-white mb-4">📖 Our Memories</h1>
                <motion.p
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="text-pink-300 text-center mb-4"
                >
                  📖 Flip Pages Using Arrows Below 👇
                </motion.p>
                <div className="flex justify-center">
                  <MemoryBook />
                </div>

                <button
                  onClick={() => setScreen(6)}
                  className="mt-6 px-6 py-2 rounded-full bg-pink-500 text-white"
                >
                  🎬 Video Surprise
                </button>
              </motion.div>
            )}

            {/* SCREEN 6 */}
            {screen === 6 && (
              <motion.div
                key="screen6"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl text-white mb-4">🎬 Video Surprise</h1>

                <video controls className="w-full rounded-xl">
                  <source src="/video.mp4" type="video/mp4" />
                </video>
                <div className="flex flex-col gap-4"></div>
                <button
                  onClick={() => setScreen(7)}
                  className="mt-6 px-6 py-2 rounded-full bg-pink-500 text-white"
                >
                  😚 One More Thing
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SCREEN 7 */}
          {screen === 7 && (
            <motion.div
              key="screen7"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl mx-auto"
            >
              <h1 className="text-4xl text-white font-bold text-center mb-8">
                😚 Few Questions For You
              </h1>

              <motion.div
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 40px rgba(255,105,180,0.7)",
                }}
                transition={{ duration: 0.2 }}
                className="bg-white/10 backdrop-blur-xl border border-pink-400/40 rounded-3xl p-8 text-center"
              >
                <h2 className="text-pink-300 text-lg mb-2">
                  Question {currentQuestion + 1} / {questions.length}
                </h2>

                {currentQ && (
                  <>
                    <h3 className="text-2xl font-bold text-white mb-8">
                      {currentQ.question}
                    </h3>

                    <div className="flex flex-col gap-4">
                      {currentQ.options.map((option, index) => (
                        <motion.button
                          key={index}
                          whileHover={{
                            scale: 1.05,
                            boxShadow: "0 0 25px rgba(255,105,180,0.7)",
                          }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleAnswer(index)}
                          className="bg-white/10 hover:bg-pink-500/20 border border-pink-400 text-white p-4 rounded-2xl"
                        >
                          {option}
                        </motion.button>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
          {/* SCREEN 8 */}
          {screen === 8 && (
            <motion.div
              key="screen8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-yellow-300 mb-6">
                👑 Congratulations My Queen 👑
              </h1>
              <motion.img
                src="/crown.gif"
                alt="crown"
                className="w-56 mx-auto rounded-3xl mb-6"
                animate={{
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-white text-xl leading-relaxed"
              >
                You crossed every obstacle 💖
                <br />
                And won the Crown of My Heart ❤️
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="text-pink-300 mt-5"
              >
                Officially promoted to...
                <br />✨ Queen of My World ✨
              </motion.p>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setScreen(9)}
                className="mt-8 px-8 py-3 rounded-full bg-yellow-500 text-black font-bold"
              >
                Continue 👑
              </motion.button>
            </motion.div>
          )}
          {screen === 9 && (
            <motion.div
              key="screen9"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <motion.h1
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-4xl font-bold text-white mb-8"
              >
                😌 Madam Ji...
                <br />
                Kaisa Laga?
              </motion.h1>

              <div className="flex gap-6 justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setScreen(10)}
                  className="px-8 py-3 rounded-full bg-green-500 text-white text-xl"
                >
                  Bahut Accha ❤️
                </motion.button>

                <motion.button
                  onMouseEnter={handleBadHover}
                  animate={{
                    x: badPos.x,
                    y: badPos.y,
                  }}
                  className="px-8 py-3 rounded-full bg-red-500 text-white text-xl"
                >
                  Bekar 😒
                </motion.button>
              </div>

              <p className="mt-8 text-pink-200">Sach sach batana 😌</p>
            </motion.div>
          )}
          {screen === 10 && (
            <motion.div
              key="screen10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <Confetti />

              <motion.h1
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-6xl font-bold text-pink-400"
              >
                I LOVE YOU ❤️
              </motion.h1>

              <motion.div
                animate={{
                  y: [-15, 15, -15],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-8xl mt-6"
              >
                🎈🍫💖👑🌹
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 text-xl text-white max-w-xl mx-auto"
              >
                Thank You For Being The Most Beautiful Part Of My Life ❤️
                <br />
                Every Memory With You Is My Favorite Memory 💖
              </motion.p>

              <motion.h2
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="mt-10 text-3xl text-pink-300"
              >
                Good Bye Princess 👑✨
              </motion.h2>
            </motion.div>
          )}
        </div>
      </main>
    </>
  );
}
