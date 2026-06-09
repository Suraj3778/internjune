import logo from "../assets/logo1.png";

function Navbar({
  homeRef,
  statsRef,
  aboutRef,
  servicesRef,
}) {
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollToSection(homeRef)}
        >
          <img
            src={logo}
            alt="Rive Infotech"
            className="h-12 w-auto"
          />
        </div>

        {/* Menu */}
        <ul className="hidden md:flex gap-10 text-white font-medium">

          <li
            onClick={() => scrollToSection(homeRef)}
            className="hover:text-blue-400 cursor-pointer transition"
          >
            HOME
          </li>

          <li
            onClick={() => scrollToSection(aboutRef)}
            className="hover:text-blue-400 cursor-pointer transition"
          >
            ABOUT
          </li>

          <li
            onClick={() => scrollToSection(servicesRef)}
            className="hover:text-blue-400 cursor-pointer transition"
          >
            SERVICES
          </li>

          <li
            onClick={() => scrollToSection(statsRef)}
            className="hover:text-blue-400 cursor-pointer transition"
          >
            PORTFOLIO
          </li>

          <li
            onClick={() => scrollToSection(statsRef)}
            className="hover:text-blue-400 cursor-pointer transition"
          >
            CAREER
          </li>

          <li
            onClick={() => scrollToSection(statsRef)}
            className="hover:text-blue-400 cursor-pointer transition"
          >
            CONTACT
          </li>

        </ul>

        {/* Button */}
        <button
          onClick={() => scrollToSection(servicesRef)}
          className="
            bg-gradient-to-r
            from-blue-500
            to-purple-500
            px-5
            py-2
            rounded-lg
            h-[40px]
            w-[130px]
            text-white
            font-medium
          "
        >
          Get Started
        </button>

      </div>
    </nav>
  );
}

export default Navbar;