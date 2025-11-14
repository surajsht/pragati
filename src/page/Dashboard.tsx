import Navbar from "../component/navbar/Navbar";
import ResponsiveNavbar from "../component/navbar/ResponsiveNavbar";

const Dashboard: React.FC = () => {
  return (
    <div className="container">
      <div className="flex flex-wrap">
        <div className="w-full md:w-72 py-6 pr-6">
          <Navbar />
          <ResponsiveNavbar />
        </div>

        <div className="border-2 border-blue-100 w-full md:w-auto md:flex-1"></div>
      </div>
    </div>
  );
};

export default Dashboard;
