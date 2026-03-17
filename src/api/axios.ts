import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:7070",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

export default api;
