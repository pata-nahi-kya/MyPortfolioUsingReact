import { Navbar } from "@/layout/Navbar.jsx";
import { About } from "@/sections/About.jsx";
import { FrontSection } from "@/sections/frontSection";
import { Experience } from "@/sections/Experience.jsx";
import { Projects } from "@/sections/Projects.jsx";
import { Testimonial } from "@/sections/Testimonial.jsx";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden h-64 w-full bg-cover bg-center">
      <Navbar />
      <FrontSection />
      
      

    </div>
  );
}

export default App;
