
// import React from "react";
// import { education } from "../../constants"; // Import your education data

// const Education = () => {
//   return (
//     <section
//       id="education"
//       className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
//     >
//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
//         <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
//         <p className="text-gray-400 mt-4 text-lg font-semibold">
//           My education has been a journey of learning and development. Here are
//           the details of my academic background
//         </p>
//       </div>

//       {/* Education Timeline */}
//       <div className="relative">
//         {/* Vertical line */}
//         <div className="absolute left-6 sm:left-1/2 w-1 bg-white h-full"></div>

//         {/* Education Entries */}
//         {education.map((edu, index) => (
//           <div
//             key={edu.id}
//             className="flex flex-col sm:flex-row w-full mb-20 relative"
//           >
//             {/* LEFT SIDE */}
//             <div className="hidden sm:flex w-1/2 justify-end pr-2.5">
//               {index % 2 !== 0 && <EducationCard edu={edu} />}
//             </div>

//             {/* TIMELINE DOT */}
//             <div
//               className="absolute left-6 sm:left-1/2 top-1/2 
//                 transform -translate-x-1/2 -translate-y-1/2 
//                 bg-gray-400 border-4 border-[#8245ec] 
//                 w-12 h-12 sm:w-16 sm:h-16 rounded-full 
//                 flex justify-center items-center z-10"
//             >
//               <img
//                 src={edu.img}
//                 alt={edu.school}
//                 className="w-full h-full object-cover rounded-full"
//               />
//             </div>

//             {/* RIGHT SIDE */}
//             <div className="hidden sm:flex w-1/2 justify-start pl-3">
//               {index % 2 === 0 && <EducationCard edu={edu} />}
//             </div>

//             {/* MOBILE VIEW */}
//             <div className="sm:hidden w-full mt-12 pl-12">
//               <EducationCard edu={edu} />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// const EducationCard = ({ edu }) => (
//   <div
//     className="relative w-full sm:w-[80%] p-8 min-h-[180px] 
//       rounded-xl shadow-2xl border border-white 
//       bg-gray-900 backdrop-blur-md 
//       shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]
//       transform transition-transform duration-300 hover:scale-105"
//   >
//     {/* Flex container for image and text */}
//     <div className="flex items-center space-x-6">
//       {/* School Logo inside card */}
//       <div className="w-24 h-14 bg-white rounded-md overflow-hidden flex items-center justify-center">
//         <img
//           src={edu.img}
//           alt={edu.school}
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Degree, School, Date */}
//       <div className="flex flex-col justify-between">
//         <div>
//           <h3 className="text-xl sm:text-2xl font-semibold text-white">
//             {edu.degree}
//           </h3>
//           <h4 className="text-md text-gray-300">{edu.school}</h4>
//         </div>
//         <p className="text-sm text-gray-500 mt-1">{edu.date}</p>
//       </div>
//     </div>

//     {/* Grade */}
//     <p className="mt-4 text-gray-400 font-bold">Grade: {edu.grade}</p>

//     {/* Description */}
//     <p className="mt-2 text-gray-400 leading-relaxed">{edu.desc}</p>
//   </div>
// );

// export default Education;





//Claude
import React from "react";

const education = [
  {
    id: 0,
    img: "https://img.collegepravesh.com/2018/03/MAIT-Delhi-Logo.png",
    school: "Maharaja Agrasen Institute of Technology, GGSIPU, Delhi",
    date: "Dec 2021 - July 2025",
    grade: "8.720 CGPA",
    desc: "I have completed my Major in Information Technology and Minor in Artificial Intelligence and Machine Learning.",
    degree: "Information Technology - BTECH",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80",
    school: "City Montessori School, Lucknow",
    date: "Apr 2018 - March 2019",
    grade: "86%",
    desc: "I completed my class 12 education from City Montessori School, Lucknow, under the ISC board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "ISC(XII) - PCM with Computer Science",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80",
    school: "City Montessori School, Lucknow",
    date: "Apr 2016 - March 2017",
    grade: "87%",
    desc: "I completed my class 10 education from City Montessori School, Lucknow, under the ICSE board, where I studied Science with Computer.",
    degree: "ICSE(X), Science with Computer Application",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-20">
        <h2 className="text-4xl sm:text-5xl font-light text-white mb-4">Education</h2>
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
        <p className="text-gray-500 text-base font-light max-w-2xl mx-auto">
          Academic journey and learning milestones
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 sm:left-1/2 w-px bg-gradient-to-b from-cyan-400/50 via-cyan-400/20 to-transparent h-full"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className="flex flex-col sm:flex-row w-full mb-24 relative"
          >
            {/* LEFT SIDE */}
            <div className="hidden sm:flex w-1/2 justify-end pr-8">
              {index % 2 !== 0 && <EducationCard edu={edu} />}
            </div>

            {/* TIMELINE DOT */}
            <div className="absolute left-6 sm:left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] border-2 border-cyan-400 w-4 h-4 rounded-full z-10 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
            </div>

            {/* RIGHT SIDE */}
            <div className="hidden sm:flex w-1/2 justify-start pl-8">
              {index % 2 === 0 && <EducationCard edu={edu} />}
            </div>

            {/* MOBILE VIEW */}
            <div className="sm:hidden w-full pl-16">
              <EducationCard edu={edu} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const EducationCard = ({ edu }) => (
  <div className="relative w-full sm:w-[90%] p-8 rounded-2xl border border-white/10 bg-[#111111] hover:border-cyan-400/30 transition-all duration-500 group">
    {/* Degree and School */}
    <div className="mb-6">
      <h3 className="text-xl font-medium text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
        {edu.degree}
      </h3>
      <h4 className="text-base text-gray-400 font-light">{edu.school}</h4>
      <p className="text-sm text-gray-500 mt-2 font-light">{edu.date}</p>
    </div>

    {/* Grade */}
    <p className="text-cyan-400 font-light text-sm mb-4">Grade: {edu.grade}</p>

    {/* Description */}
    <p className="text-gray-400 leading-relaxed font-light text-sm">
      {edu.desc}
    </p>
  </div>
);

export default Education;