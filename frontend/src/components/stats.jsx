import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Counter({ end, suffix, trigger }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const timer = setInterval(() => {
      current += Math.max(1, Math.ceil(end / 60));

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      setCount(current);
    }, 40);

    return () => clearInterval(timer);
  }, [end, trigger]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

function StatCard({ item }) {
  const [rotateKey, setRotateKey] = useState(0);

  const runAnimation = () => {
    setRotateKey((prev) => prev + 1);
  };

  return (
    <div
      onMouseEnter={runAnimation}
      className="
        relative
        w-64
        h-64
        rounded-full
        border
        border-white/10
        bg-slate-900/30
        backdrop-blur-xl
        flex
        flex-col
        items-center
        justify-center
        overflow-hidden
        cursor-pointer
        hover:scale-105
        transition-all
        duration-300
      "
    >
      {/* Inner Ring */}
      <div
        className={`
          absolute
          inset-3
          rounded-full
          border
          ${item.border}
          opacity-30
        `}
      />

      {/* Rotating Dot */}
      <motion.div
        key={rotateKey}
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{
          duration: 2.5,
          ease: "linear",
        }}
      >
        <div
          className={`
            absolute
            top-[6px]
            left-1/2
            -translate-x-1/2
            w-4
            h-4
            rounded-full
            ${item.dot}
            shadow-[0_0_20px_rgba(255,255,255,0.5)]
          `}
        />
      </motion.div>

      {/* Number */}
      <h2
        className={`
          text-6xl
          md:text-7xl
          font-bold
          mb-3
          ${item.color}
        `}
      >
        <Counter
          end={item.end}
          suffix={item.suffix}
          trigger={rotateKey}
        />
      </h2>

      {/* Title */}
      <p className="text-gray-400 text-xs tracking-[3px] text-center px-6">
        {item.title}
      </p>
    </div>
  );
}

function Stats() {
  const stats = [
    {
      end: 7,
      suffix: "+",
      title: "YEARS EXCELLENCE",
      color: "text-blue-300",
      border: "border-blue-400",
      dot: "bg-blue-400",
    },
    {
      end: 3,
      suffix: "+",
      title: "OFFICE LOCATIONS",
      color: "text-purple-300",
      border: "border-purple-400",
      dot: "bg-purple-400",
    },
    {
      end: 100,
      suffix: "+",
      title: "TEAM MEMBERS",
      color: "text-emerald-300",
      border: "border-emerald-400",
      dot: "bg-emerald-400",
    },
    {
      end: 500,
      suffix: "+",
      title: "PROJECTS DONE",
      color: "text-pink-300",
      border: "border-pink-400",
      dot: "bg-pink-400",
    },
  ];

  return (
    <section className="relative bg-[#020817] py-24 overflow-hidden">

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="w-40 h-40 rounded-full bg-blue-500/10 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <StatCard item={item} />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;