// import React from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const Contact = () => {

//   const sendEmail = async (e) => {
//     e.preventDefault();

//     const formData = {
//       name: e.target.user_name.value,
//       email: e.target.user_email.value,
//       subject: e.target.subject.value,
//       message: e.target.message.value,
//     };

//     try {
//       const res = await fetch("http://localhost:4000/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (data.success) {
//         toast.success("Message sent successfully! ✅", {
//           position: "top-right",
//           autoClose: 3000,
//           theme: "dark",
//         });
//         e.target.reset();
//       } else {
//         toast.error("Failed to send message. Please try again.", {
//           position: "top-right",
//           autoClose: 3000,
//           theme: "dark",
//         });
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Server error. Please try again later.", {
//         position: "top-right",
//         autoClose: 3000,
//         theme: "dark",
//       });
//     }
//   };

//   return (
//     <section
//       id="contact"
//       className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
//     >
//       {/* Toast Container */}
//       <ToastContainer />

//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <h2 className="text-4xl font-bold text-white">CONTACT</h2>
//         <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
//         <p className="text-gray-400 mt-4 text-lg font-semibold">
//           I’d love to hear from you—reach out for any opportunities or questions!
//         </p>
//       </div>

//       {/* Contact Form */}
//       <div className="mt-8 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700">
//         <h3 className="text-xl font-semibold text-white text-center">
//           Connect With Me <span className="ml-1">🚀</span>
//         </h3>

//         <form onSubmit={sendEmail} className="mt-4 flex flex-col space-y-4">
//           <input
//             type="email"
//             name="user_email"
//             placeholder="Your Email"
//             required
//             className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
//           />
//           <input
//             type="text"
//             name="user_name"
//             placeholder="Your Name"
//             required
//             className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
//           />
//           <input
//             type="text"
//             name="subject"
//             placeholder="Subject"
//             required
//             className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
//           />
//           <textarea
//             name="message"
//             placeholder="Message"
//             rows="4"
//             required
//             className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
//           />
          
//           {/* Send Button */}
//           <button
//             type="submit"
//             className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition"
//           >
//             Send
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default Contact;















// //CLaude
// import React, { useState } from "react";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   });
//   const [status, setStatus] = useState('');

//   const sendEmail = async () => {
//     setStatus('sending');

//     try {
//       const res = await fetch("http://localhost:4000/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (data.success) {
//         setStatus('success');
//         setFormData({ name: '', email: '', subject: '', message: '' });
//         setTimeout(() => setStatus(''), 3000);
//       } else {
//         setStatus('error');
//         setTimeout(() => setStatus(''), 3000);
//       }
//     } catch (error) {
//       console.error(error);
//       setStatus('error');
//       setTimeout(() => setStatus(''), 3000);
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   return (
//     <section
//       id="contact"
//       className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
//     >
//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <h2 className="text-4xl sm:text-5xl font-light text-white mb-4">Contact</h2>
//         <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
//         <p className="text-gray-500 text-base font-light max-w-2xl mx-auto">
//           Let's connect and discuss opportunities
//         </p>
//       </div>

//       {/* Contact Form */}
//       <div className="w-full max-w-2xl bg-[#111111] p-8 md:p-10 rounded-2xl border border-white/10">
//         <h3 className="text-2xl font-light text-white text-center mb-8">
//           Get In Touch
//         </h3>

//         <div className="flex flex-col space-y-5">
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Your Email"
//             className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light"
//           />
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Your Name"
//             className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light"
//           />
//           <input
//             type="text"
//             name="subject"
//             value={formData.subject}
//             onChange={handleChange}
//             placeholder="Subject"
//             className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light"
//           />
//           <textarea
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             placeholder="Message"
//             rows="5"
//             className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light resize-none"
//           />
          
//           {/* Send Button */}
//           <button
//             onClick={sendEmail}
//             disabled={status === 'sending'}
//             className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] py-4 text-white font-medium rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {status === 'sending' ? 'Sending...' : 'Send Message'}
//           </button>

//           {/* Status Messages */}
//           {status === 'success' && (
//             <p className="text-cyan-400 text-center text-sm font-light">Message sent successfully!</p>
//           )}
//           {status === 'error' && (
//             <p className="text-red-400 text-center text-sm font-light">Failed to send. Please try again.</p>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;




//gpt
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const sendEmail = async () => {
    setStatus('sending');

    try {
      const res = await fetch("http://localhost:4000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully! ✅", {
          position: "top-right",
          autoClose: 3000,
          theme: "dark",
        });
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error("Failed to send message. Please try again.", {
          position: "top-right",
          autoClose: 3000,
          theme: "dark",
        });
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error. Please try again later.", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
      setStatus('error');
    } finally {
      setTimeout(() => setStatus(''), 3000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
    >
      {/* Toast Container */}
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-light text-white mb-4">Contact</h2>
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-6"></div>
        <p className="text-gray-500 text-base font-light max-w-2xl mx-auto">
          Let's connect and discuss opportunities
        </p>
      </div>

      {/* Contact Form */}
      <div className="w-full max-w-2xl bg-[#111111] p-8 md:p-10 rounded-2xl border border-white/10">
        <h3 className="text-2xl font-light text-white text-center mb-8">
          Get In Touch
        </h3>

        <div className="flex flex-col space-y-5">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light"
          />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light"
          />
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows="5"
            className="w-full p-4 rounded-xl bg-[#0a0a0a] text-white border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-all duration-300 font-light resize-none"
          />
          
          {/* Send Button */}
          <button
            onClick={sendEmail}
            disabled={status === 'sending'}
            className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] py-4 text-white font-medium rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;


