// export const Testimonial = () => {
//   return (
//     <>
//       <div className="text-center">
//         <div className="font-black italic">
//           How to contact{" "}
//           <span className="text-blue-800"> rakshit chandgadhiya</span> ?
//         </div>
//         <div>
//           I am open for collaboration and freelance work. Let's connect!
//         </div>
//       </div>
//       <div className="flex justify-center py-10 gap-4">
//         <div className="bg-blue-500 rounded-3xl p-4 text-white w-1/2">
//           <form class="max-w-sm mx-auto">
//             <div class="mb-5">
//               <label
//                 for="email"
//                 class="block mb-2.5 text-sm font-medium text-heading"
//               >
//                 Your email
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
//                 placeholder="example@gmail.com"
//                 required
//               />
//             </div>
//             <div class="mb-5">
//               <label
//                 for="password"
//                 class="block mb-2.5 text-sm font-medium text-heading"
//               >
//                 Your message
//               </label>
//               <input
//                 type="password"
//                 id="password"
//                 class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
//                 placeholder="hello rakshit chandgadhiya"
//                 required
//               />
//             </div>

//             <button
//               type="submit"
//               class="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
//             >
//               Submit
//             </button>
//           </form>
//         </div>
//         <div >
//           <div className="bg-yellow-300 rounded-3xl p-4 w-1/2">
//             <div className="text-center font-bold text-lg">
//               Contact Information
//             </div>
//             <div>
//               <p>
//                 Email:{" "}
//                 <span className="text-blue-800">
//                   rakshit.chandgadhiya@gmail.com
//                 </span>
//               </p>
//             </div>
//             <div>
//               <p>Phone: +91 9876543210</p>
//             </div>
//             <div>
//               <p>Location: Ahmedabad, Gujarat</p>
//             </div>
//           </div>
//           <div className="bg-lime-600 p-4 w-1/2 mt-4 rounded-3xl">
//             <div>currently available</div>
//             <div>
//               I'm currently open to new opportunities and exciting projects.
//               Whether you need a full-time engineer or a freelance consultant,
//               let's talk!
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

export const Testimonial = () => {
  return (
    <>
      {/* Header */}
      <div className="text-center">
        <div className="font-black italic">
          How to contact{" "}
          <span className="text-blue-800">rakshit chandgadhiya</span>?
        </div>
        <div>
          I am open for collaboration and freelance work. Let's connect!
        </div>
      </div>

      {/* Cards container – flex row, centered */}
      <div className="flex justify-center py-10 gap-6">
        {/* Left card: Form */}
        <div className="bg-blue-500 rounded-3xl p-4 text-white w-96">
          <form className="max-w-sm mx-auto">
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block mb-2.5 text-sm font-medium text-heading"
              >
                Your email
              </label>
              <input
                type="email"
                id="email"
                className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xl/30 placeholder:text-body"
                placeholder="example@gmail.com"
                required
              />
            </div>
            <div className="mb-5">
              <label
                htmlFor="message"
                className="block mb-2.5 text-sm font-medium text-heading"
              >
                Your message
              </label>
              <input
                type="text"
                id="message"
                className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xl/30 placeholder:text-body"
                placeholder="hello rakshit chandgadhiya"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-cyan-500 shadow-lg shadow-cyan-500/50 hover:bg-cyan-600 focus:ring-4 focus:ring-cyan-300 font-medium leading-5 rounded-base text-sm px-4 py-2.5 "
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right column: stacked cards, centered */}
        <div className="flex flex-col items-center gap-4 w-96">
          {/* Contact Information card */}
          <div className="bg-yellow-300 rounded-3xl p-4 w-full">
            <div className="text-center font-bold text-lg">
              Contact Information
            </div>
            <div>
              <p>
                Email:{" "}
                <span className="text-blue-800">rakshit.chauhan@gmail.com</span>
              </p>
            </div>
            <div>
              <p>Phone: +91 9876543210</p>
            </div>
            <div>
              <p>Location: Ahmedabad, Gujarat</p>
            </div>
          </div>

          {/* Availability card */}
          <div className="bg-lime-600 p-4 w-full rounded-3xl">
            <div>currently available</div>
            <div>
              I'm currently open to new opportunities and exciting projects.
              Whether you need a full-time engineer or a freelance consultant,
              let's talk!
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
