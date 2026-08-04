import { useEffect, useState } from "react";
import api from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const response = await api.get("/projects");
      setProjects(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-3xl font-bold text-purple-400 mb-6">
        📁 Projects
      </h2>

      {projects.length === 0 ? (
        <p className="text-gray-400 text-center">
          No projects found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-800 rounded-xl p-5 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-purple-400 font-semibold">
                🚀 Level : {project.level}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;