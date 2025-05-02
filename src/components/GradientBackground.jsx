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

      
    </>
  );
}
