import { GoStack } from "react-icons/go";
import { TfiStatsUp } from "react-icons/tfi";
import { IoIosSettings } from "react-icons/io";

const Navbar: React.FC = () => {
  return (
    <div className="hidden md:block">
      <h1 className="font-bold font-heading text-4xl text-primary mb-6 pb-6 border-b-2 border-black border-opacity-50">
        Pragati
      </h1>

      <ul className="flex flex-col gap-5">
        <li className="text-lg flex items-center gap-3">
          <GoStack />
          Dashboard
        </li>
        <li className="text-lg flex items-center gap-3">
          <TfiStatsUp />
          Stats
        </li>
        <li className="text-lg flex items-center gap-3">
          <IoIosSettings />
          Settings
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
