import axios from "axios";

const api = axios.create({
  baseURL: "https://realstate-backend-i373.onrender.com/api",
  withCredentials: true,
});

//http://localhost:8000/api
//https://realstate-backend-zxqd.onrender.com/api

export default api;
