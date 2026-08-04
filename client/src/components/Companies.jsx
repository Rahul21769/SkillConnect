import { useEffect, useState } from "react";
import api from "../services/api";

function Companies() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  async function fetchCompanies() {
    try {
      const response = await api.get("/companies");
      setCompanies(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-3xl font-bold text-yellow-400 mb-6">
        🏢 Companies
      </h2>

      {companies.length === 0 ? (
        <p className="text-gray-400 text-center">
          No companies found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {companies.map((company) => (
            <div
              key={company.name}
              className="bg-gray-800 rounded-xl p-5 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {company.name}
              </h3>

              <p className="text-gray-300 mb-2">
                📍 {company.location}
              </p>

              <p className="text-yellow-400 font-semibold">
                🏭 {company.industry}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Companies;