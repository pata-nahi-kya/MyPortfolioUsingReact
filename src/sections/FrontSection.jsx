import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

export const FrontSection = () => {
  return (
    <section className="front-section bg-[url('background.jpg')] min-h-screen w-full bg-cover bg-no-repeat pt-16">
      <div className="flex flex-row">
        <div className="w-1/2 flex flex-col items-center justify-center h-[calc(100vh-4rem)]">
          <div className="relative">
            <img
              src="mypic.png"
              className="w-lg h-auto rounded-sm shadow-[6px_2px_49px_8px_rgba(249,115,22,0.5)]"
            />
            {/* <div className="absolute top-1 left-2 animate-ping ">*</div> */}
            {/* <div className="absolute top-2 left-2 ">
              <div className="relative flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full">
                <span className="relative flex size-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex size-3 rounded-full bg-sky-500"></span>
                </span>

                <span className="text-3 text-white ">available for work</span>
              </div>
            </div> */}

            <div className="absolute top-2 left-2 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full">
              <span className="relative flex size-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex size-3 rounded-full bg-sky-500"></span>
              </span>
              <span className="text-sm text-white leading-none">
                available for work
              </span>
            </div>

            <div className="absolute bottom-2 right-2 py-2 px-3 bg-black/40">
              project experience
            </div>
          </div>
        </div>

        <div className="w-1/2 flex flex-col justify-center p-2 gap-1.5">
          {/* creating glass effect with black background and blue background */}
          <div className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-1xl rounded-full px-4 text-blue-200 shadow-lg w-fit ">
            software engineerer - Java, JavaScript and React
          </div>

          <div className="text-7xl font-bold py-2">
            Crafting digital experiences with precision.
          </div>
          <div className="text-4xl py-2">
            {" "}
            Hi, I'm <span className="text-blue-500">
              rakshit chandgadhiya
            </span>{" "}
            — a software engineer specializing in React, Next.js, and
            TypeScript. I build scalable, performant web applications that users
            love.
          </div>
          <div className="flex flex-row gap-2">
            <button className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-2xl rounded-full px-4 text-blue-200 shadow-lg w-fit hover:bg-blue-500/50">
              contact me
            </button>

            <button className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-2xl rounded-full px-4 text-blue-200 shadow-lg w-fit hover:bg-blue-500/50">download cv</button>
          </div>
          <div>
            <div className="flex flex-row gap-2 py-2 items-center">
              <div className="text-1xl ">follow me:</div>
              <div className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-2xl rounded-full p-2 text-blue-200 shadow-lg w-fit hover:bg-blue-500/50">
                <FaFacebook />
              </div>
              <div className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-2xl rounded-full p-2 text-blue-200 shadow-lg w-fit hover:bg-blue-500/50">
                <FaTwitter />
              </div>
              <div className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-2xl rounded-full p-2 text-blue-200 shadow-lg w-fit hover:bg-blue-500/50">
                <FaLinkedin />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
