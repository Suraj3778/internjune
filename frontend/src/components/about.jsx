import { motion } from "framer-motion";

import about1 from "../assets/about/logo6.jpg";
import about2 from "../assets/about/logo7.jpg";
import about3 from "../assets/about/logo8.jpg";

function About() {
  const features = [
    {
      icon: "⚡",
      title: "Maximize Efficiency",
      desc: "Streamlined workflows that cut costs and save time.",
      color: "text-blue-400",
      border: "border-blue-500/30",
      bg: "bg-blue-500/10",
    },
    {
      icon: "✓",
      title: "Strategic Guidance",
      desc: "Expert advisors aligned to your business goals.",
      color: "text-purple-400",
      border: "border-purple-500/30",
      bg: "bg-purple-500/10",
    },
    {
      icon: "☕",
      title: "24/7 Support",
      desc: "Round-the-clock assistance whenever you need it.",
      color: "text-emerald-400",
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/10",
    },
    {
      icon: "◎",
      title: "Competitive Edge",
      desc: "Technology that puts you ahead of the competition.",
      color: "text-red-400",
      border: "border-red-500/30",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <section className="relative bg-[#020817] py-24 overflow-hidden">

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-10"
          >

            {/* Badge */}
            <div className="inline-flex w-fit items-center px-6 py-3 rounded-full border border-blue-500/30 bg-blue-500/5">
              <span className="text-blue-300 text-xs tracking-[4px] font-semibold">
                ABOUT RIVEYRA
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-[42px] md:text-[64px] leading-tight font-bold text-white">
              We Build{" "}
              <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-purple-400 bg-clip-text text-transparent">
                Remarkable
              </span>
              <br />
              Digital Experiences
            </h2>

            {/* Description */}
            <p className="text-white/80 text-[16px] md:text-[18px] leading-8 max-w-[520px]">
              Riveyra Infotech is Kanpur's premier software development
              company with over 7 years of proven excellence,
              delivering reliable and innovative digital solutions
              across India and beyond.
            </p>

            {/* Feature Cards */}
            <div className="space-y-6">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 10 }}
                  className="
                    flex
                    items-start
                    gap-4
                    px-6
                    py-6
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-xl
                    transition-all
                    duration-300
                  "
                >
                  <div
                    className={`
                      w-12
                      h-12
                      rounded-xl
                      border
                      ${item.border}
                      ${item.bg}
                      flex
                      items-center
                      justify-center
                      text-xl
                      ${item.color}
                    `}
                  >
                    {item.icon}
                  </div>

                  <div>
                    <h4 className="text-white font-semibold text-lg">
                      {item.title}
                    </h4>

                    <p className="text-gray-400 text-sm mt-1">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5">

              <button
                className="
                  h-[50px]
                  w-[180px]
                  rounded-lg
                  bg-gradient-to-r
                  from-[#7DAFFF]
                  to-[#C98BFF]
                  text-black
                  font-semibold
                  hover:scale-105
                  transition
                "
              >
                Our Story →
              </button>

              <button
                className="
                  h-[50px]
                  w-[180px]
                  rounded-lg
                  border
                  border-blue-500/30
                  bg-slate-900/30
                  backdrop-blur-xl
                  text-white
                  hover:bg-blue-500/10
                  transition
                "
              >
                Watch Intro
              </button>

            </div>

          </motion.div>

          {/* Right Side Images */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="grid grid-cols-[1.15fr_0.85fr] gap-4 h-[650px]">

              <div className="overflow-hidden rounded-[32px]">
                <img
                  src={about1}
                  alt=""
                  className="w-full h-full object-cover hover:scale-105 transition duration-700"
                />
              </div>

              <div className="flex flex-col gap-4">

                <div className="overflow-hidden rounded-[32px] h-1/2">
                  <img
                    src={about2}
                    alt=""
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                  />
                </div>

                <div className="overflow-hidden rounded-[32px] h-1/2">
                  <img
                    src={about3}
                    alt=""
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                  />
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;