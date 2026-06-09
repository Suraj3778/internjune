import { motion } from "framer-motion";

import logo2 from "../assets/certificates/logo2.jpg";
import logo3 from "../assets/certificates/logo3.jpg";
import logo4 from "../assets/certificates/logo4.png";
import logo5 from "../assets/certificates/logo5.jpg";

function Certification() {
  const logos = [logo2, logo3, logo4, logo5];

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:block"
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          w-[180px]
          rounded-[30px]
          border
          border-blue-500/20
          bg-slate-900/40
          backdrop-blur-xl
          p-5
          shadow-[0_0_40px_rgba(59,130,246,0.15)]
        "
      >
        <h3
          className="
            text-center
            text-white
            text-[11px]
            tracking-[4px]
            font-semibold
            mb-6
          "
        >
          CERTIFIED BY
        </h3>

        {logos.map((logo, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.08,
              y: -3,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
            }}
            className="
              h-[95px]
              rounded-2xl
              mb-4
              flex
              items-center
              justify-center
              p-3
              bg-gradient-to-br
              from-slate-800/90
              to-slate-900/90
              border
              border-blue-500/20
              shadow-[0_0_20px_rgba(59,130,246,0.12)]
            "
          >
            <img
              src={logo}
              alt={`Certificate ${index + 1}`}
              className="
                max-w-[85%]
                max-h-[70%]
                object-contain
              "
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default Certification;