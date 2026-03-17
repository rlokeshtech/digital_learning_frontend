import { useState } from "react";
import NavBar from "./NavBar";

export default function Home() {
  const [certificateId, setCertificateId] = useState("");
  const [result, setResult] = useState(null); 
  // result = { valid: true/false, data: {} }

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/certificate/verify",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ certificateId }),
        }
      );

      const data = await response.json();

      setResult(data); // store result instead of alert
    } catch (error) {
      setResult({ valid: false });
    }
  };

  return (
    <div>
      <NavBar />

      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <div className="bg-white p-8 shadow-lg rounded-xl w-96 text-center">
          <h1 className="text-2xl font-bold mb-4">
            Blockchain Certificate Verification
          </h1>

          <form onSubmit={handleVerify}>
            <input
              type="text"
              value={certificateId}
              onChange={(e) => setCertificateId(e.target.value)}
              placeholder="Enter Certificate ID"
              className="w-full border p-2 rounded mb-4"
              required
            />

            <button className="w-full bg-blue-600 text-white py-2 rounded">
              Verify
            </button>
          </form>

          {/* ✅ RESULT DISPLAY */}
          {result && (
  <div className="mt-6 w-full">
    {result.valid ? (
      <div className="p-6 border-2 border-green-500 rounded-xl bg-green-50 text-center shadow-md">

        <div className="text-4xl mb-2">✅</div>

        <h2 className="text-xl font-bold text-green-700 mb-2">
          Certificate Verified
        </h2>

        {/* Certificate Card */}
        <div className="bg-white p-4 rounded-lg shadow-inner mt-4 text-left">
          <p className="mb-2">
            <strong>Certificate ID:</strong> {certificateId}
          </p>

          <p className="mb-2">
            <strong>Student Name:</strong> {result.studentName}
          </p>

          <p className="mb-2">
            <strong>Course Completed:</strong> {result.courseName}
          </p>

          {result.issuedDate && (
            <p className="mb-2">
              <strong>Issued Date:</strong> {result.issuedDate}
            </p>
          )}
        </div>
      </div>
    ) : (
      <div className="p-6 border-2 border-red-500 rounded-xl bg-red-50 text-center shadow-md">
        <div className="text-4xl mb-2">❌</div>

        <h2 className="text-xl font-bold text-red-700">
          Invalid Certificate
        </h2>

        <p className="mt-2">
          This student has not completed the course or the certificate does not exist.
        </p>
      </div>
    )}
  </div>
)}




        </div>
      </div>
    </div>
  );
}





// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Home = () => {
//   const [certId, setCertId] = useState('');
//   const [studentCertId, setStudentCertId] = useState('');
//   const navigate = useNavigate()

//   const handleEmployerVerify = (e) => {
//     e.preventDefault();
//     // TODO: Call backend API: fetch('/api/verify-cert', { method: 'POST', body: JSON.stringify({ certId }) })
//     console.log('Verify employer cert ID:', certId);
//     alert('Verification submitted (connect to backend)');
//   };

//   const handleStudentCheck = (e) => {
//     e.preventDefault();
//     // TODO: Call backend API for student cert status
//     console.log('Check student cert ID:', studentCertId);
//     alert('Status checked (connect to backend)');
//   };

//   const handleLogin = () => {
//   navigate('/auth', );
// };

//   return (
//     <div className="bg-gradient-to-br from-purple-50 to-white min-h-screen">
//       {/* Navbar */}
//       <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             <div className="flex items-center">
//               <h1 className="text-2xl font-bold text-purple-600">DCV Platform</h1>
//             </div>
//             <div className="flex items-center space-x-4">
//               <a href="#" className="text-gray-600 hover:text-purple-600 font-medium hidden md:block">Home</a>
//               <a href="#" className="text-gray-600 hover:text-purple-600 font-medium hidden md:block">Courses</a>
//               <button
//                 onClick={handleLogin}
//                 className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition duration-300 shadow-md"
//               >
//                 Student Login
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Hero */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
//         <div className="text-center mb-20">
//           <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
//             Verify Credentials Securely
//           </h2>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//             Blockchain-powered certificate validation for online learning—tamper-proof with Ethereum.[file:1]
//           </p>
//         </div>

//         {/* 3 Cards */}
//         <div className="grid md:grid-cols-3 gap-8">
//           {/* Employer Card */}
//           <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-purple-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
//             <div className="text-purple-600 w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Employer Verification</h3>
//             <p className="text-gray-600 mb-6 text-center">Enter Certificate ID to validate instantly via blockchain hash.[file:1]</p>
//             <form onSubmit={handleEmployerVerify} className="space-y-4">
//               <input
//                 type="text"
//                 placeholder="Enter Certificate ID"
//                 value={certId}
//                 onChange={(e) => setCertId(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 required
//               />
//               <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-medium transition duration-300">
//                 Verify
//               </button>
//             </form>
//           </div>

//           {/* Student Card */}
//           <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-purple-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 md:col-span-1">
//             <div className="text-green-600 w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//               </svg>
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Student Check</h3>
//             <p className="text-gray-600 mb-6 text-center">Check if your certificate is verified on blockchain.</p>
//             <form onSubmit={handleStudentCheck} className="space-y-4">
//               <input
//                 type="text"
//                 placeholder="Your Certificate ID"
//                 value={studentCertId}
//                 onChange={(e) => setStudentCertId(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                 required
//               />
//               <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium transition duration-300">
//                 Check Status
//               </button>
//             </form>
//           </div>

//           {/* About Card */}
//           <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-purple-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 md:col-span-1">
//             <div className="text-indigo-600 w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">About Website</h3>
//             <p className="text-gray-600 mb-6 text-center">Secure, decentralized platform using React, Node.js, MongoDB, and Ethereum for tamper-proof credentials.[file:1]</p>
//             <ul className="space-y-2 text-sm text-gray-600">
//               <li>• Blockchain verification</li>
//               <li>• Student progress tracking</li>
//               <li>• Employer instant checks</li>
//             </ul>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Home;
