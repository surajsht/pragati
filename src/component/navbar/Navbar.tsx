const Navbar: React.FC = () => {
  return (
    <div className="container py-4 hidden lg:block">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-bold font-heading text-4xl text-primary">
          Pragati
        </h1>

        <ul className="flex items-center gap-8">
          <li className="text-lg">Dashboard</li>
          <li className="text-lg">Stats</li>
          <li className="text-lg">Settings</li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
