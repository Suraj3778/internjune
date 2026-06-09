import { motion } from "framer-motion";

function Services() {
  return (
    <section className="relative bg-[#020817] py-28 overflow-hidden">

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-6 text-center translate-x-20">

        {/* Small Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-6 h-[1px] bg-blue-400"></div>

          <span className="text-white text-[11px] tracking-[4px] font-semibold">
            WHAT WE OFFER
          </span>

          <div className="w-6 h-[1px] bg-blue-400"></div>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="
            text-[32px]
            md:text-[44px]
            font-bold
            leading-[1.2]
          "
        >
          <span className="text-white">
            Deep Technical Expertise,
          </span>

          <br />

          <span className="bg-gradient-to-r from-[#6EA8FF] via-[#A78BFA] to-[#7FE7D8] bg-clip-text text-transparent">
            Supporting Modern Systems
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="
            mt-5
            text-white/70
            text-[13px]
            leading-7
            max-w-[500px]
            mx-auto
            translate-x-70
          "
        >
          AI, Cloud, Blockchain & Security solutions
          built for modern businesses.
        </motion.p>

      </div>

    </section>
  );
}

export default Services;