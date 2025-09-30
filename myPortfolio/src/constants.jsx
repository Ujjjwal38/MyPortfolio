// Skills Section Logo's
import demoVideo from './components/Work/DemoVideo.mp4';
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';


// Experience Section Logo's
import uppcllogo from './assets/company_logo/uppcl_logo.png';

// Education Section Logo's

import cmsLogo from './assets/education_logo/download.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/background.png';
import realtimechat from './assets/work_logo/realtimechat.png';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
    
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },

      { name: 'Redux', logo: reduxLogo },
    
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
     
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'Springboot', logo: springbootLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
    
      { name: 'Java', logo: javaLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
     
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: uppcllogo,
     
      role: "Summer Internship — UPSLDC ",
      company: "U.P. Power Corporation Ltd. (UPPCL)",
      date: "Aug 2024 - Sep 2024",
      desc: "During my internship at U.P. Power Corporation Ltd., I gained hands-on knowledge of how the power grid operates, ensuring stable electricity distribution by balancing generation and consumption. I applied data analysis techniques to study seasonal consumption patterns, particularly during high-demand periods like summer, which helped in optimizing electricity generation and distribution. Additionally, I assisted in preparing analytical reports and utilized forecasting methods to support decisions on when to increase or decrease electricity production based on consumption trends.",

      skills: [
        "Python", 
        "Data Analysis",
        "Forecasting",
        "SQL",
      ],
    },
    {
      id: 1,
      img: "https://learnsmasher.in/wp-content/uploads/2023/09/lse-2-1-1-1024x325.png",
      role: "Fullstack Developer Intern",
      company: "LearnSmasher EdTech Pvt. Ltd.",
      date: "Aug 2023 - Sep 2023",
      desc: "During my internship, I developed a chat application using WebSockets and Socket.io to provide live updates and enhance user engagement. I also created responsive applications with Node.js and Express.js, ensuring smooth performance and usability. In addition, I streamlined data storage and retrieval with MongoDB, which improved application performance and scalability. As part of my work, I also built and deployed advanced projects, including a full-featured e-commerce platform.",
      skills: [
        "ReactJS",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
        "MongoDB",
        "Node.js",
        "Express.js",
        "WebSockets",
        "Socket.io",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: "https://img.collegepravesh.com/2018/03/MAIT-Delhi-Logo.png",
      school: "Maharaja Agrasen Institute of Technology, GGSIPU, Delhi",
      date: "Dec 2021 - July 20255",
      grade: "8.720 CGPA",
      desc: "I have completed my Major in Information Technology and Minor in Artificial Intelligence and Machine Learning.",
      degree: "Information Technology - BTECH",
    },
    {
      id: 2,
      img: cmsLogo    ,
      school: "City Montessori School, Lucknow",
      date: "Apr 2018 - March 2019",
      grade: "86",
      desc: "I completed my class 12 education from ,City Montessori School, Lucknow, under the ISC board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "ISC(XII) - PCM with Computer Science",
    },
    {
      id: 3,
      img: cmsLogo,
      school: "City Montessori School, Lucknow",
      date: "Apr 2016 - March 2017",
      grade: "87",
      desc: "I completed my class 10 education from City Montessori School, Lucknow, under the ICSE board, where I studied Science with Computer.",
      degree: "ICSE(X), Science with Computer Application",
    },
  ];
  
export const projects = [
  {
      id: 0,
      title: "Movie Booking System",
      description:
        "Built a full-stack movie booking platform with Clerk authentication, real-time movie APIs, and seat selection. Implemented user dashboards, Inngest workflows, and MongoDB Atlas for scalability, while optimizing media via Cloudinary and delivering a responsive React/Node.js app.",
      image: webverLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Node.js", "Express.js", "MongoDB", "Clerk", "Inngest", "Cloudinary"],
      github: "https://github.com/Ujjjwal38/Movie-Booking",
      webapp: "",
    },
    {
      id: 1,
      title: "Fashion Recommendation System",
      description:
        "Developed a system that solves the cold-start problem for new users. Selected as in Flipkart GRiD 5.0 as a National Finalists.",
      video:demoVideo,
      tags: ["Python", "Machine Learning", "Faster R-CNN", "MobileNetV2"],
      github: "",
      webapp: "",
    },
   
    {
      id: 2,
      title: "Real Time Chat Application",
      description:
        "Built a scalable chat platform with Node.js, Express.js, and Socket.io, featuring secure authentication, instant messaging, WebSocket connections, and MongoDB storage for high-performance, real-time communication.",
      image: realtimechat,
      tags: ["Node.js", "Express.js", "Socket.io", "WebSocket", "MongoDB"],
      github: "",
      webapp: "",
    }, 
  ];  