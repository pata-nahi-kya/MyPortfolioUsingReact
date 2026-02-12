export const Projects = () => {
  return (
    <>
      <div className="text-center text-5xl font-semibold mask-y-from-neutral-200">
        project that makes an impact
      </div>
      <div className="flex flex-row gap-6 p-4">
        <div className="bg-gray-500 w-1/2 p-1.5 rounded-3xl overflow-hidden">
          <img
            className="rounded-3xl p-4 hover:scale-105 ease-in-out duration-600"
            src="p1.png"
            alt=""
          />
          <div className="text-center">
            <h1 className="text-2xl font-bold">expense tracker</h1>
            <p>
              this project helps you track your expenses which is build on react
              , nodejs tailwind css and mongodb
            </p>
          </div>
        </div>
        <div className="bg-gray-500 w-1/2 p-1.5 rounded-3xl overflow-hidden">
          <div>
            <img
              className="rounded-3xl p-4 hover:scale-105 ease-in-out duration-600"
              src="p2.png"
              alt=""
            />
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-bold">file manager</h1>
            <p>
              this project helps you manage your files which is build on react,
              springboot and sql
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
