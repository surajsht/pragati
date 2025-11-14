import { useState } from "react";
import { FaBarsStaggered } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

const ResponsiveNavbar = () => {
  const [toggleNavbar, setToggleNavbar] = useState<boolean>(false);

  const openNavbar = (): void => {
    setToggleNavbar(true);
  };

  const closeNavbar = (): void => {
    setToggleNavbar(false);
  };

  return (
    <div className="container md:hidden">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-bold font-heading text-4xl text-primary">
          Pragati
        </h1>

        <button className="text-2xl hover:text-accent" onClick={openNavbar}>
          <FaBarsStaggered />
        </button>
      </div>

      <ul
        className={`fixed top-0 bottom-0 h-full w-1/2 sm:w-60 pt-14 px-8 pb-8 shadow-2xl flex flex-col gap-4 z-10 bg-white transition-all duration-500 ease-in-out ${
          toggleNavbar ? "right-0" : "right-[-50%] sm:right-15rem"
        }`}
      >
        <button
          className="absolute top-4 left-7 text-2xl hover:text-accent"
          onClick={closeNavbar}
        >
          <IoClose />
        </button>

        <li className="text-lg">Dashboard</li>
        <li className="text-lg">Stats</li>
        <li className="text-lg">Settings</li>
      </ul>
    </div>
  );
};

export default ResponsiveNavbar;
