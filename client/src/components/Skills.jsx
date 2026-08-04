import { useEffect, useState } from "react";
import api from "../services/api";

function Skills() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetchSkills();
  }, []);

  async function fetchSkills() {
    try {
      const response = await api.get("/skills");
      setSkills(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-3xl font-bold text-green-400 mb-6">
        🛠 Skills
      </h2>

      {skills.length === 0 ? (
        <p className="text-gray-400 text-center">
          No skills found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-gray-800 rounded-xl p-5 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {skill.name}
              </h3>

              <p className="text-green-400 font-semibold">
                📂 {skill.category}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Skills;