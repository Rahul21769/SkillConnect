import { useEffect, useState } from "react";
import api from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-3xl font-bold text-blue-400 mb-6">
        👥 Users
      </h2>

      {users.length === 0 ? (
        <p className="text-gray-400 text-center">
          No users found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {users.map((user) => (
            <div
              key={user.email}
              className="bg-gray-800 rounded-xl p-5 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {user.name}
              </h3>

              <p className="text-gray-300 mb-2">
                📧 {user.email}
              </p>

              <p className="text-gray-400 mb-2">
                📍 {user.location}
              </p>

              <p className="text-green-400 font-semibold">
                💼 {user.experience} Years Experience
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;