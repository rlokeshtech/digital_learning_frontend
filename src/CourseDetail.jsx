import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const blockchainModules = [
  {
    id: 1,
    title: "BC Module 1: Blockchain Basics",
    videoUrl: "https://www.youtube.com/embed/SSo_EIwHSd4",
    quiz: [
      { q: "Blockchain is ___?", a: "decentralized" },
      { q: "Data is stored in?", a: "blocks" },
      { q: "Blockchain is secure? (yes/no)", a: "yes" },
    ],
  },
  {
    id: 2,
    title: "BC Module 2: Hashing",
    videoUrl: "https://www.youtube.com/embed/bBC-nXj3Ng4",
    quiz: [
      { q: "Hashing is used for?", a: "security" },
      { q: "SHA is a?", a: "hash" },
      { q: "Hash is reversible? (yes/no)", a: "no" },
    ],
  },
];

const mernModules = [
  {
    id: 1,
    title: "MERN Module 1: HTML, CSS, JS",
    videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE",
    quiz: [
      { q: "HTML stands for?", a: "hypertext markup language" },
      { q: "CSS is used for?", a: "styling" },
      { q: "JS is used for?", a: "logic" },
    ],
  },
];

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const courseId = Number(id);
  const modules = courseId === 1 ? blockchainModules : mernModules;
  const courseName =
    courseId === 1 ? "Blockchain Course" : "MERN Stack Course";

  const [unlockedModule, setUnlockedModule] = useState(0);
  const [answers, setAnswers] = useState({});

  const handleAnswerChange = (moduleId, index, value) => {
    setAnswers({
      ...answers,
      [`${moduleId}-${index}`]: value.toLowerCase().trim(),
    });
  };

  const checkQuiz = async (moduleIndex) => {
    const module = modules[moduleIndex];
    let correct = true;

    module.quiz.forEach((q, i) => {
      const userAnswer = answers[`${module.id}-${i}`];
      if (userAnswer !== q.a) correct = false;
    });

    if (!correct) {
      alert("❌ Some answers are wrong.");
      return;
    }

    if (moduleIndex === modules.length - 1) {
      alert("🎉 Course Completed!");

      const response = await fetch(
        "http://localhost:5000/api/certificate/issue",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentName: user.name,
            courseName: courseName,
          }),
        }
      );

      const data = await response.json();
      navigate("/certificate", { state: data });
    } else {
      alert("✅ Next module unlocked.");
      setUnlockedModule((prev) => prev + 1);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">{courseName}</h1>

      {modules.map((mod, index) => {
        const isLocked = index > unlockedModule;

        return (
          <div key={mod.id} className="mb-8 p-6 bg-white shadow rounded-lg">
            <h2 className="text-xl font-semibold mb-4">
              {mod.title} {isLocked && "🔒"}
            </h2>

            {!isLocked && (
              <>
                <iframe
                  className="w-full h-64 mb-4 rounded"
                  src={mod.videoUrl}
                  title="Module"
                  allowFullScreen
                ></iframe>

                {mod.quiz.map((q, i) => (
                  <div key={i} className="mb-3">
                    <p>{q.q}</p>
                    <input
                      type="text"
                      className="border p-2 w-full rounded"
                      onChange={(e) =>
                        handleAnswerChange(mod.id, i, e.target.value)
                      }
                    />
                  </div>
                ))}

                <button
                  onClick={() => checkQuiz(index)}
                  className="mt-4 bg-green-600 text-white px-6 py-2 rounded"
                >
                  Submit Quiz
                </button>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}