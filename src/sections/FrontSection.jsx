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

            <div className="absolute bottom-2 right-2 py-2 px-3 bg-black/40">project experience</div>
          </div>
        </div>



        <div>
          <div>okay</div>
          <div>everything</div>
        </div>
      </div>
    </section>
  );
};
