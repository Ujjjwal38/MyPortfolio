// import React, { useState } from "react";
// import { projects } from "../../constants";

// const Work = () => {
//   const [selectedProject, setSelectedProject] = useState(null);

//   const handleOpenModal = (project) => {
//     setSelectedProject(project);
//   };

//   const handleCloseModal = () => {
//     setSelectedProject(null);
//   };

//   return (
//     <section
//       id="work"
//       className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
//     >
//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
//         <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
//         <p className="text-gray-400 mt-4 text-lg font-semibold">
//           A showcase of the projects I have worked on, highlighting my skills
//           and experience in various technologies
//         </p>
//       </div>

//       {/* Projects Grid */}
//       <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//         {projects.map((project) => (
//           <div
//             key={project.id}
//             onClick={() => handleOpenModal(project)}
//             className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
//           >
//             <div className="p-4">{
//               project.video ? (
//                 <video
//                   src={project.video}
//                   controls
//                   className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
//                 />
//               ) : (
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="w-full h-48 object-cover rounded-xl"
//                 />)}
//             </div>
//             <div className="p-6">
//               <h3 className="text-2xl font-bold text-white mb-2">
//                 {project.title}
//               </h3>
//               <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
//                 {project.description}
//               </p>
//               <div className="mb-4">
//                 {project.tags.map((tag, index) => (
//                   <span
//                     key={index}
//                     className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Modal Container */}
//       {selectedProject && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
//           <div className="bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">
//             <div className="flex justify-end p-4">
//               <button
//                 onClick={handleCloseModal}
//                 className="text-white text-3xl font-bold hover:text-purple-500"
//               >
//                 &times;
//               </button>
//             </div>

//             <div className="flex flex-col">
//               <div className="w-full flex justify-center bg-gray-900 px-4">
//                  {selectedProject.video ? (
//                 <video
//                   src={selectedProject.video}
//                   className="w-full h-auto max-h-[70vh] object-contain rounded-xl shadow-2xl"
//                   controls
//                   autoPlay
//                 />
//               ) : (
//                 <img
//                   src={selectedProject.image}
//                   alt={selectedProject.title}
//                   className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
//                 />)}
//               </div>
//               <div className="lg:p-8 p-6">
//                 <h3 className="lg:text-3xl font-bold text-white mb-4 text-md">
//                   {selectedProject.title}
//                 </h3>
//                 <p className="text-gray-400 mb-6 lg:text-base text-xs">
//                   {selectedProject.description}
//                 </p>
//                 <div className="flex flex-wrap gap-2 mb-6">
//                   {selectedProject.tags.map((tag, index) => (
//                     <span
//                       key={index}
//                       className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//                 <div className="flex gap-4">
//                  {selectedProject.github && ( <a
//                     href={selectedProject.github}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
//                   >
//                     View Code
//                   </a>)}
//                   {selectedProject.webapp && (<a
//                     href={selectedProject.webapp}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
//                   >
//                     View Live
//                   </a>)}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Work;



//Claude
// import React, { useState } from "react";

// const projects = [
//   {
//     id: 0,
//     title: "Movie Booking System",
//     description: "Built a full-stack movie booking platform with Clerk authentication, real-time movie APIs, and seat selection. Implemented user dashboards, Inngest workflows, and MongoDB Atlas for scalability, while optimizing media via Cloudinary and delivering a responsive React/Node.js app.",
//     image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
//     tags: ["React JS", "Node.js", "MongoDB", "Clerk", "Cloudinary"],
//     github: "https://github.com/Ujjjwal38/Movie-Booking",
//     webapp: "",
//   },
//   {
//     id: 1,
//     title: "Fashion Recommendation System",
//     description: "Developed a system that solves the cold-start problem for new users. Selected as National Finalists in Flipkart GRiD 5.0.",
//     image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
//     tags: ["Python", "Machine Learning", "Faster R-CNN", "MobileNetV2"],
//     github: "",
//     webapp: "",
//   },
//   {
//     id: 2,
//     title: "Real Time Chat Application",
//     description: "Built a scalable chat platform with Node.js, Express.js, and Socket.io, featuring secure authentication, instant messaging, WebSocket connections, and MongoDB storage for high-performance, real-time communication.",
//     image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",
//     tags: ["Node.js", "Express.js", "Socket.io", "WebSocket", "MongoDB"],
//     github: "",
//     webapp: "",
//   },
// ];

// const Work = () => {
//   const [selectedProject, setSelectedProject] = useState(null);

//   return (
//     <section id="work" className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans">
//       {/* Section Title */}
//       <div className="text-center mb-20">
//         <h2 className="text-4xl sm:text-5xl font-light text-white mb-4">Projects</h2>
//         <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
//         <p className="text-gray-500 text-base font-light max-w-2xl mx-auto">
//           Showcase of projects highlighting skills across various technologies
//         </p>
//       </div>

//       {/* Projects Grid */}
//       <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//         {projects.map((project) => (
//           <div
//             key={project.id}
//             onClick={() => setSelectedProject(project)}
//             className="border border-white/10 bg-[#111111] rounded-2xl overflow-hidden cursor-pointer hover:border-cyan-400/30 hover:-translate-y-2 transition-all duration-500 group"
//           >
//             <div className="overflow-hidden">
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
//               />
//             </div>
//             <div className="p-6">
//               <h3 className="text-xl font-medium text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
//                 {project.title}
//               </h3>
//               <p className="text-gray-500 mb-4 line-clamp-3 text-sm font-light">
//                 {project.description}
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {project.tags.slice(0, 3).map((tag, index) => (
//                   <span
//                     key={index}
//                     className="inline-block bg-cyan-400/10 text-xs font-light text-cyan-400 rounded-lg px-3 py-1 border border-cyan-400/20"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Modal */}
//       {selectedProject && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
//           <div className="bg-[#111111] rounded-2xl border border-white/10 w-full max-w-4xl overflow-hidden relative">
//             <button
//               onClick={() => setSelectedProject(null)}
//               className="absolute top-6 right-6 text-gray-400 hover:text-cyan-400 text-3xl font-light z-10 transition-colors duration-300"
//             >
//               ×
//             </button>

//             <div className="flex flex-col">
//               <div className="w-full bg-black">
//                 <img
//                   src={selectedProject.image}
//                   alt={selectedProject.title}
//                   className="w-full h-auto max-h-[60vh] object-contain"
//                 />
//               </div>
//               <div className="p-8">
//                 <h3 className="text-3xl font-medium text-white mb-4">
//                   {selectedProject.title}
//                 </h3>
//                 <p className="text-gray-400 mb-6 text-base font-light leading-relaxed">
//                   {selectedProject.description}
//                 </p>
//                 <div className="flex flex-wrap gap-2 mb-8">
//                   {selectedProject.tags.map((tag, index) => (
//                     <span
//                       key={index}
//                       className="bg-cyan-400/10 text-xs font-light text-cyan-400 rounded-lg px-4 py-2 border border-cyan-400/20"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//                 <div className="flex gap-4">
//                   {selectedProject.github && (
//                     <a
//                       href={selectedProject.github}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 bg-[#0a0a0a] hover:bg-cyan-400/10 border border-white/10 hover:border-cyan-400/30 text-gray-300 hover:text-cyan-400 px-6 py-3 rounded-xl text-base font-light text-center transition-all duration-300"
//                     >
//                       View Code
//                     </a>
//                   )}
//                   {selectedProject.webapp && (
//                     <a
//                       href={selectedProject.webapp}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] text-white px-6 py-3 rounded-xl text-base font-medium text-center transition-all duration-300"
//                     >
//                       View Live
//                     </a>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Work;







//Claude v2
import React, { useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans">
      {/* Section Title */}
      <div className="text-center mb-20">
        <h2 className="text-4xl sm:text-5xl font-light text-white mb-4">Projects</h2>
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
        <p className="text-gray-500 text-base font-light max-w-2xl mx-auto">
          Showcase of projects highlighting skills across various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="border border-white/10 bg-[#111111] rounded-2xl overflow-hidden cursor-pointer hover:border-cyan-400/30 hover:-translate-y-2 transition-all duration-500 group"
          >
            <div className="overflow-hidden">
              {project.video ? (
                <video
                  src={project.video}
                  controls
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
              ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
              )}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-4 line-clamp-3 text-sm font-light">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-cyan-400/10 text-xs font-light text-cyan-400 rounded-lg px-3 py-1 border border-cyan-400/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="bg-[#111111] rounded-2xl border border-white/10 w-full max-w-4xl overflow-hidden relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-cyan-400 text-3xl font-light z-10 transition-colors duration-300"
            >
              ×
            </button>

            <div className="flex flex-col">
              <div className="w-full bg-black">
                {selectedProject.video ? (
                  <video
                    src={selectedProject.video}
                    className="w-full h-auto max-h-[60vh] object-contain"
                    controls
                    autoPlay
                  />
                ) : (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-auto max-h-[60vh] object-contain"
                  />
                )}
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-medium text-white mb-4">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 mb-6 text-base font-light leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-cyan-400/10 text-xs font-light text-cyan-400 rounded-lg px-4 py-2 border border-cyan-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#0a0a0a] hover:bg-cyan-400/10 border border-white/10 hover:border-cyan-400/30 text-gray-300 hover:text-cyan-400 px-6 py-3 rounded-xl text-base font-light text-center transition-all duration-300"
                    >
                      View Code
                    </a>
                  )}
                  {selectedProject.webapp && (
                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] text-white px-6 py-3 rounded-xl text-base font-medium text-center transition-all duration-300"
                    >
                      View Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;