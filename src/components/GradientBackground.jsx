import { motion } from "framer-motion";

export default function GradientBackground() {
  return (
    <>
      <div className="fixed inset-0 -z-50 bg-gradient-to-br from-blue-50 via-indigo-50 to-white dark:from-slate-950 dark:via-blue-950 dark:to-slate-900" />

      {/* SVG grid overlay */}
      <div className="fixed inset-0 -z-40 pointer-events-none">
        <svg
          className="w-full h-full opacity-10 dark:opacity-10 text-blue-900 dark:text-white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {[30, 20, 10].map((r) => (
            <circle
              key={r}
              cx="50%"
              cy="50%"
              r={`${r}%`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      {/* Floating animated dots */}
      <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-600 dark:bg-white opacity-20 dark:opacity-30"
            style={{
              width: `${Math.random() * 5 + 2}px`,
              height: `${Math.random() * 5 + 1}px`,
            }}
            animate={{
              x: [
                `${Math.random() * 100}vw`,
                `${Math.random() * 100}vw`,
                `${Math.random() * 100}vw`,
              ],
              y: [
                `${Math.random() * 100}vh`,
                `${Math.random() * 100}vh`,
                `${Math.random() * 100}vh`,
              ],
            }}
            transition={{
              duration: Math.random() * 80 + 60,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </>
  );
}
