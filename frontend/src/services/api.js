
import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-1572ad64.up.railway.app",
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
