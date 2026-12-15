import axios from "axios";

const api = axios.create({
  baseURL: "https://realstate-backend-zxqd.onrender.com/ap",
  withCredentials: true,
});

//http://localhost:8000/api
//i

export default api;
