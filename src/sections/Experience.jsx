export const Experience = () => {
  const tech = ["React", "Next.js", "TypeScript", "Java", "Tailwind", "Python"];
  return (
    <>
      <div className="flex flex-col">
        <div className="text-center text-cyan-500 text-2xl py-10">
          technologies with I can work
        </div>

        <div className="overflow-x-hidden [&::-webkit-scrollbar]: pb-10">
          <div className="relative">
            <div className="flex w-max text-2xl items-center animate-scroll">
              {[...tech, ...tech].map((item, index) => (
                <div
                  key={index}
                  className="bg-black px-4 py-2 rounded-full mr-40"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

/* <div class="relative h-full w-full bg-black">
        <div class="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]"></div>
        <div class="absolute left-0 right-0 top-[-10%] h-250 w-250 rounded-full bg-[radial-gradient(circle_400px_at_50%_300px,#fbfbfb36,#000)]">
            rakshit
        </div>
      </div> */
