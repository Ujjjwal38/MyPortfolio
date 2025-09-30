// import React from 'react';
// import ReactTypingEffect from 'react-typing-effect';
// import Tilt from 'react-parallax-tilt';
// import profileImage from '../../assets/profile2.png';

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
//     >
//       <div className="flex flex-col-reverse md:flex-row justify-between items-center">
//         {/* Left Side */}
//         <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
//           {/* Greeting */}
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
//             Hi, I am
//           </h1>
//           {/* Name */}
//           <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
//             Ujjwal Pathak
//           </h2>
//           {/* Skills Heading with Typing Effect */}
//           <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
//             <span className="text-white">I am a </span>
//             <ReactTypingEffect
//               text={[
//                 'Fullstack Developer',
//                 'UI/UX Designer',
//                 'Coder',
//                 'Tech Enthusiast',
//               ]}
//               speed={100}
//               eraseSpeed={50}
//               typingDelay={500}
//               eraseDelay={2000}
//               cursorRenderer={(cursor) => (
//                 <span className="text-[#8245ec]">{cursor}</span>
//               )}
//             />
//           </h3>
//           {/* About Me Paragraph */}
//           <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
//             I’m a full-stack developer who sees debugging as a conversation with the computer until it listens. Skilled in the MERN stack, I’ve built projects like a food delivery app, a real-time chat system, and an inventory management tool. I was also a Flipkart Grid finalist for developing a Fashion Recommendation System.
//           </p>
//           {/* Resume Button */}
//           <a
//             href="https://drive.google.com/file/d/1WKiCQHrTCijlInP5KYpnWNPRVBJrUmrS/view?usp=sharing"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
//             style={{
//               background: 'linear-gradient(90deg, #8245ec, #a855f7)',
//               boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
//             }}
//           >
//             DOWNLOAD CV
//           </a>
          
//         </div>
//         {/* Right Side */}
//         <div className="md:w-1/2 flex justify-center md:justify-end">
//           <Tilt
//             className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
//             tiltMaxAngleX={20}
//             tiltMaxAngleY={20}
//             perspective={1000}
//             scale={1.05}
//             transitionSpeed={1000}
//             gyroscope={true}
//           >
//             <img
//               src={profileImage}
//               alt="Ujjwal Pathak"
//               className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
//             />
//           </Tilt>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;





//Claude
// import React from 'react';
// import ReactTypingEffect from 'react-typing-effect';
// import Tilt from 'react-parallax-tilt';
// import profileImage from '../../assets/profile2.png';

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="min-h-screen flex items-center py-20 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16"
//     >
//       <div className="flex flex-col-reverse md:flex-row justify-between items-center w-full gap-12">
//         {/* Left Side */}
//         <div className="md:w-1/2 text-center md:text-left">
//           {/* Greeting */}
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-400 mb-3">
//             Hi, I am
//           </h1>
//           {/* Name */}
//           <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
//             Ujjwal Pathak
//           </h2>
//           {/* Skills Heading with Typing Effect */}
//           <h3 className="text-xl sm:text-2xl md:text-3xl font-light mb-6 text-gray-300">
//             <span className="text-gray-400">I am a </span>
//             <ReactTypingEffect
//               text={[
//                 'Fullstack Developer',
//                 'UI/UX Designer',
//                 'Coder',
//                 'Tech Enthusiast',
//               ]}
//               speed={100}
//               eraseSpeed={50}
//               typingDelay={500}
//               eraseDelay={2000}
//               cursorRenderer={(cursor) => (
//                 <span className="text-cyan-400">{cursor}</span>
//               )}
//               className="text-cyan-400 font-medium"
//             />
//           </h3>
//           {/* About Me Paragraph */}
//           <p className="text-base sm:text-lg text-gray-400 mb-10 leading-relaxed font-light">
//             I'm a full-stack developer who sees debugging as a conversation with the computer until it listens. Skilled in the MERN stack, I've built projects like a food delivery app, a real-time chat system, and an inventory management tool. I was also a Flipkart Grid finalist for developing a Fashion Recommendation System.
//           </p>
//           {/* Resume Button */}
//           <a
//             href="https://drive.google.com/file/d/1WKiCQHrTCijlInP5KYpnWNPRVBJrUmrS/view?usp=sharing"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-block text-white py-4 px-10 rounded-lg text-base font-medium transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)]"
//           >
//             DOWNLOAD CV
//           </a>
//         </div>
        
//         {/* Right Side */}
//         <div className="md:w-1/2 flex justify-center md:justify-end">
//           <Tilt
//             className="w-64 h-64 sm:w-80 sm:h-80 md:w-[28rem] md:h-[28rem] rounded-full relative"
//             tiltMaxAngleX={15}
//             tiltMaxAngleY={15}
//             perspective={1000}
//             scale={1.05}
//             transitionSpeed={1500}
//             gyroscope={true}
//           >
//             <div className="w-full h-full rounded-full overflow-hidden border-2 border-cyan-400/20 shadow-[0_0_60px_rgba(6,182,212,0.15)]">
//               <img
//                src={profileImage}
//                 alt="Ujjwal Pathak"
//                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
//               />
//             </div>
//             <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none"></div>
//           </Tilt>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;




//Claude v2


import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile2.png';

const About = () => {
  return (
    <section
      id="about"
      className="flex items-center py-12 px-[7vw] md:px-[7vw] lg:px-[16vw] font-sans mt-16"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center w-full gap-12">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-400 mb-3">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-normal whitespace-nowrap">
            Ujjwal Pathak
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-light mb-6 text-gray-300">
            <span className="text-gray-400">I am a </span>
            <ReactTypingEffect
              text={[
                'Fullstack Developer',
                'UI/UX Designer',
                'Coder',
                'Tech Enthusiast',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-cyan-400">{cursor}</span>
              )}
              className="text-cyan-400 font-medium"
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg text-gray-400 mb-10 leading-relaxed font-light">
            I'm a full-stack developer who sees debugging as a conversation with the computer until it listens. Skilled in the MERN stack, I've built projects like a movie booking system and a real-time chat system. I was also a Flipkart Grid finalist for developing a Fashion Recommendation System.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/125kw1zJr_RYJsDbPurIoOSRTAE2Y4nPj/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-4 px-10 rounded-lg text-base font-medium transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)]"
          >
            DOWNLOAD CV
          </a>
        </div>
        
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-72 h-72 sm:w-96 sm:h-96 md:w-[32rem] md:h-[32rem] rounded-full relative"
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1500}
            gyroscope={true}
          >
            {/* <div className="w-full h-full rounded-full overflow-hidden border-4 border-cyan-400 shadow-[0_0_80px_rgba(6,182,212,0.6)]"> */}
              <div className="w-full h-full rounded-full overflow-hidden border border-cyan-400/30 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
              <img
                src={profileImage}
                alt="Ujjwal Pathak"
                className="w-full h-full object-cover"
              />
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;