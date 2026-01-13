export const Navbar = () => {
  return (
    <header className="text-[#969696] fixed top-0 left-0 w-full h-16 z-50 bg-black/70 backdrop-blur ">
      <div className="flex justify-between items-center px-6 py-4">
        <div className="font-bold rounded-2xl ">
          <a href="" className="hover:text-white">#CR#</a>
        </div>

        <nav className="bg-[#110f0f] space-x-4.5 rounded-md flex flex-row items-center p-2">
          <a href="" id="about" className="hover:text-white">
            About
          </a>
          <a href="" id="project" className="hover:text-white">
            Project
          </a>
          <a href="" id="experience" className="hover:text-white">
            Experience
          </a>
          <a href="" id="testimonial" className="hover:text-white">
            Testimonial
          </a>
        </nav>

        <div className="bg-[#110f0f] p-2 rounded-2xl hover:bg-white hover:text-black transition duration-300">
          <a href="">Contact</a>
        </div>
      </div>
    </header>
  );
};

// what i learnt from this page is that 
//so what i learnt is always pr try to use padding as much as possible 
