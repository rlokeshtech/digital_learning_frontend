import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./NavBar";

export default function Courses() {
  const navigate = useNavigate();

  const [courses] = useState([
    {
      id: 1,
      title: "Blockchain Fundamentals",
      description: "Learn blockchain basics.",
      duration: "4 Weeks",
    },
    {
      id: 2,
      title: "MERN Stack Development",
      description: "Full stack development.",
      duration: "8 Weeks",
    },
  ]);

  const handleEnroll = (course) => {
    navigate(`/course/${course.id}`);
  };

  return (
    <div>
      <NavBar />
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          Available Courses
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {courses.map((course) => (
            <div key={course.id} className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
              <p className="mb-2">{course.description}</p>
              <p className="text-sm mb-4">Duration: {course.duration}</p>

              <button
                onClick={() => handleEnroll(course)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}





// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Courses = () => {
//   const [courses, setCourses] = useState([]);
//   const [enrolled, setEnrolled] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) return navigate('/auth');

//     // Fetch courses and user enrolled from backend
//     fetchCourses();
//     fetchEnrolled();
//   }, [navigate]);

//   const fetchCourses = async () => {
//     try {
//       const res = await fetch('http://localhost:5000/api/courses');
//       const data = await res.json();
//       setCourses(data);
//     } catch (err) {
//       console.error('Fetch courses error');
//     }
//   };

//   const fetchEnrolled = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch('http://localhost:5000/api/enrolled', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
//       setEnrolled(data);
//     } catch (err) {
//       console.error('Fetch enrolled error');
//     }
//   };

//   const handleEnroll = async (courseId) => {
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch(`http://localhost:5000/api/enroll/${courseId}`, {
//         method: 'POST',
//         headers: { 
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`
//         },
//       });
//       if (res.ok) {
//         fetchEnrolled(); // Refresh
//         alert('Enrolled successfully!');
//       }
//     } catch (err) {
//       alert('Enrollment failed');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-20">
//           <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
//             Available Courses
//           </h2>
//           <p className="text-xl text-gray-600">Enroll in courses and track progress towards certificates.[file:1]</p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {courses.map((course) => (
//             <div key={course._id} className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-purple-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
//               <img src={course.image || 'https://via.placeholder.com/400x200?text=Course'} alt={course.name} className="w-full h-48 object-cover rounded-xl mb-6" />
//               <h3 className="text-2xl font-bold text-gray-800 mb-4">{course.name}</h3>
//               <p className="text-gray-600 mb-6">{course.description}</p>
//               <p className="text-indigo-600 font-semibold mb-6">Duration: {course.duration}</p>
//               <button
//                 onClick={() => handleEnroll(course._id)}
//                 disabled={enrolled.some(e => e.course._id === course._id)}
//                 className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white py-3 rounded-xl font-bold transition duration-300 shadow-lg"
//               >
//                 {enrolled.some(e => e.course._id === course._id) ? 'Enrolled' : 'Enroll Now'}
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Courses;
