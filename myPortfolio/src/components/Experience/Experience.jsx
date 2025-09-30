// import React from "react";
// import { experiences } from "../../constants"; // Import your data

// const Experience = () => {
//   return (
//     <section
//     id="experience"
//     className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
//     >
//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
//         <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
//         <p className="text-gray-400 mt-4 text-lg font-semibold">
//           A collection of my work experience and the roles I have taken in
//           various organizations
//         </p>
//       </div>

//       {/* Experience Timeline */}
//       <div className="relative">
//         {/* Vertical line */}
//         <div className="absolute left-6 sm:left-1/2 w-1 bg-white h-full"></div>

//         {/* Experience Entries */}
//         {experiences.map((experience, index) => (
//           <div
//             key={experience.id}
//             className="flex flex-col sm:flex-row w-full mb-20 relative"
//           >
//             {/* LEFT SIDE */}
//             <div className="hidden sm:flex w-1/2 justify-end pr-2.5">
//               {index % 2 !== 0 && <ExperienceCard experience={experience} />}
//             </div>

//             {/* TIMELINE DOT (centered vertically) */}
//             <div
//               className="absolute left-6 sm:left-1/2 top-1/2 
//                 transform -translate-x-1/2 -translate-y-1/2 
//                 bg-gray-400 border-4 border-[#8245ec] 
//                 w-12 h-12 sm:w-16 sm:h-16 rounded-full 
//                 flex justify-center items-center z-10"
//             >
//               <img
//                 src={experience.img}
//                 alt={experience.company}
//                 className="w-full h-full object-cover rounded-full"
//               />
//             </div>

//             {/* RIGHT SIDE */}
//             <div className="hidden sm:flex w-1/2 justify-start pl-3">
//               {index % 2 === 0 && <ExperienceCard experience={experience} />}
//             </div>

//             {/* MOBILE VIEW: always left aligned near line */}
//             <div className="sm:hidden w-full mt-12 pl-12">
//               <ExperienceCard experience={experience} />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// const ExperienceCard = ({ experience }) => (
//   <div
//     className="relative w-full sm:w-[80%] p-8 min-h-[180px] 
//       rounded-xl shadow-2xl border border-white 
//       bg-gray-900 backdrop-blur-md 
//       shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]
//       transform transition-transform duration-300 hover:scale-105"
//   >
//     {/* Flex container for image and text */}
//     <div className="flex items-center space-x-6">
//       {/* Company Logo inside card */}
//       <div className="w-24 h-14 bg-white rounded-md overflow-hidden flex items-center justify-center">
//         <img
//         src={experience.img}
//           alt={experience.company}
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Role, Company, and Date */}
//       <div className="flex flex-col justify-between">
//         <div>
//           <h3 className="text-xl sm:text-2xl font-semibold text-white">
//             {experience.role}
//           </h3>
//           <h4 className="text-md text-gray-300">{experience.company}</h4>
//         </div>
//         <p className="text-sm text-gray-500 mt-1">{experience.date}</p>
//       </div>
//     </div>

//     {/* Description */}
//     <p className="mt-4 text-gray-400 leading-relaxed">{experience.desc}</p>

//     {/* Skills */}
//     <div className="mt-4">
//       <h5 className="font-medium text-white">Skills:</h5>
//       <ul className="flex flex-wrap mt-2">
//         {experience.skills.map((skill, index) => (
//           <li
//             key={index}
//             className="bg-[#8245ec] text-gray-300 px-4 py-1 
//               text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
//           >  
//             {skill}
//           </li>
//         ))}
//       </ul>
//     </div>
//   </div>
// );

// export default Experience;





//Claude
import React from "react";

const experiences = [
  {
    id: 0,
    img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&q=80",
    role: "Summer Internship — UPSLDC",
    company: "U.P. Power Corporation Ltd. (UPPCL)",
    date: "Aug 2024 - Sep 2024",
    desc: "During my internship at U.P. Power Corporation Ltd., I gained hands-on knowledge of how the power grid operates, ensuring stable electricity distribution by balancing generation and consumption. I applied data analysis techniques to study seasonal consumption patterns, particularly during high-demand periods like summer, which helped in optimizing electricity generation and distribution.",
    skills: ["Python", "Data Analysis", "Forecasting", "SQL"],
  },
  {
    id: 1,
    img: "https://learnsmasher.in/wp-content/uploads/2023/09/lse-2-1-1-1024x325.png",
    role: "Fullstack Developer Intern",
    company: "LearnSmasher EdTech Pvt. Ltd.",
    date: "Aug 2023 - Sep 2023",
    desc: "During my internship, I developed a chat application using WebSockets and Socket.io to provide live updates and enhance user engagement. I also created responsive applications with Node.js and Express.js, ensuring smooth performance and usability. In addition, I streamlined data storage and retrieval with MongoDB.",
    skills: ["ReactJS", "JavaScript", "Tailwind CSS", "MongoDB", "Node.js", "Express.js", "WebSockets"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-20">
        <h2 className="text-4xl sm:text-5xl font-light text-white mb-4">Experience</h2>
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
        <p className="text-gray-500 text-base font-light max-w-2xl mx-auto">
          Professional journey and roles in various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 sm:left-1/2 w-px bg-gradient-to-b from-cyan-400/50 via-cyan-400/20 to-transparent h-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className="flex flex-col sm:flex-row w-full mb-24 relative"
          >
            {/* LEFT SIDE */}
            <div className="hidden sm:flex w-1/2 justify-end pr-8">
              {index % 2 !== 0 && <ExperienceCard experience={experience} />}
            </div>

            {/* TIMELINE DOT */}
            <div className="absolute left-6 sm:left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] border-2 border-cyan-400 w-4 h-4 rounded-full z-10 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
            </div>

            {/* RIGHT SIDE */}
            <div className="hidden sm:flex w-1/2 justify-start pl-8">
              {index % 2 === 0 && <ExperienceCard experience={experience} />}
            </div>

            {/* MOBILE VIEW */}
            <div className="sm:hidden w-full pl-16">
              <ExperienceCard experience={experience} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ExperienceCard = ({ experience }) => (
  <div className="relative w-full sm:w-[90%] p-8 rounded-2xl border border-white/10 bg-[#111111] hover:border-cyan-400/30 transition-all duration-500 group">
    {/* Role and Company */}
    <div className="mb-6">
      <h3 className="text-xl font-medium text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
        {experience.role}
      </h3>
      <h4 className="text-base text-gray-400 font-light">{experience.company}</h4>
      <p className="text-sm text-gray-500 mt-2 font-light">{experience.date}</p>
    </div>

    {/* Description */}
    <p className="text-gray-400 leading-relaxed mb-6 font-light text-sm">
      {experience.desc}
    </p>

    {/* Skills */}
    <div>
      <h5 className="font-light text-gray-400 text-sm mb-3">Skills:</h5>
      <ul className="flex flex-wrap gap-2">
        {experience.skills.map((skill, index) => (
          <li
            key={index}
            className="bg-cyan-400/10 text-cyan-400 px-4 py-1.5 text-xs rounded-lg border border-cyan-400/20 font-light"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Experience;