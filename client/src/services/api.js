import axios from "axios";

const api = axios.create({
  baseURL: "https://skillconnect-kuwr.onrender.com/api",
});

export default api;