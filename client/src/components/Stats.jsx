import { useEffect, useState } from "react";
import api from "../services/api";

function Stats() {
  const [users, setUsers] = useState([]);
  const [skills, setSkills] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const [usersRes, skillsRes, companiesRes, projectsRes] =
        await Promise.all([
          api.get("/users"),
          api.get("/skills"),
          api.get("/companies"),
          api.get("/projects"),
        ]);

      setUsers(usersRes.data);
      setSkills(skillsRes.data);
      setCompanies(companiesRes.data);
      setProjects(projectsRes.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">

      <div className="bg-blue-600 text-white rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-all duration-300">
        <h2 className="text-lg font-semibold">👥 Users</h2>
        <p className="text-4xl font-bold mt-2">
          {users.length}
        </p>
      </div>

      <div className="bg-green-600 text-white rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-all duration-300">
        <h2 className="text-lg font-semibold">🛠 Skills</h2>
        <p className="text-4xl font-bold mt-2">
          {skills.length}
        </p>
      </div>

      <div className="bg-yellow-500 text-white rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-all duration-300">
        <h2 className="text-lg font-semibold">🏢 Companies</h2>
        <p className="text-4xl font-bold mt-2">
          {companies.length}
        </p>
      </div>

      <div className="bg-purple-600 text-white rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-all duration-300">
        <h2 className="text-lg font-semibold">📁 Projects</h2>
        <p className="text-4xl font-bold mt-2">
          {projects.length}
        </p>
      </div>

    </div>
  );
}

export default Stats;