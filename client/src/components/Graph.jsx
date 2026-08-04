import { useEffect, useState } from "react";
import api from "../services/api";

function Graph() {
  const [graph, setGraph] = useState([]);

  useEffect(() => {
    fetchGraph();
  }, []);

  async function fetchGraph() {
    try {
      const response = await api.get("/graph");
      setGraph(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-6 mt-8 mb-10">
      <h2 className="text-3xl font-bold text-red-400 mb-6">
        🔗 Graph Connections
      </h2>

      {graph.length === 0 ? (
        <p className="text-gray-400 text-center">
          No graph connections found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {graph.map((item, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl p-5 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                👤 {item.user}
              </h3>

              <p className="text-blue-400 font-medium mb-2">
                💻 Skill : {item.skill}
              </p>

              <p className="text-green-400 font-medium">
                📁 Project : {item.project}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Graph;