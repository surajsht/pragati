import Navbar from "./component/navbar/Navbar";
import ResponsiveNavbar from "./component/navbar/ResponsiveNavbar";

const App = () => {
  return (
    <div className="bg-background">
      <Navbar />
      <ResponsiveNavbar />
    </div>
  );
};

export default App;
