import axios from "axios";

const axiosInstance = axios.create({
  withCredentials: true,

  baseURL:
    import.meta.env.MODE === "development"
      ? "http://localhost:3000/api"
      : "/api",
});


export default axiosInstance;
