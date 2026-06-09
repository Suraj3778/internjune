import Certification from "./Certification";

function Hero({ aboutRef, servicesRef }) {
  const scrollToSection = (ref) => {
    ref?.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Video Background */}
      <video
        src="/videos/rive1.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full">

        {/* Move Hero Content Right */}
        <div className="lg:ml-24">

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">

            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              We Shape
            </span>

            <br />

            <span className="text-white">
              Digital Futures
            </span>

            <br />

            <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
              Together.
            </span>

          </h1>

          {/* Description */}
          <p className="text-gray-300 mt-8 max-w-xl text-lg leading-relaxed">
            Leveraging innovation, technology and consumer-centric
            strategies to build extraordinary digital products that
            define tomorrow's businesses.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-10">

            <button
              onClick={() => scrollToSection(aboutRef)}
              className="
                h-[45px]
                w-[220px]
                rounded-[8px]
                bg-gradient-to-r
                from-[#7DAFFF]
                to-[#C88BFF]
                text-[#0f172a]
                text-[15px]
                font-semibold
                flex
                items-center
                justify-center
                hover:scale-105
                transition-all
                duration-300
              "
            >
              Consult Our Experts →
            </button>

            <button
              onClick={() => scrollToSection(servicesRef)}
              className="
                h-[45px]
                w-[220px]
                rounded-[8px]
                border
                border-[#284B7A]
                bg-[#07111f]/50
                backdrop-blur-xl
                text-white
                text-[15px]
                font-semibold
                hover:border-blue-400
                transition-all
                duration-300
              "
            >
              View Our Work
            </button>

          </div>

        </div>

        {/* Certification */}
        <Certification />

      </div>

    </section>
  );
}

export default Hero;