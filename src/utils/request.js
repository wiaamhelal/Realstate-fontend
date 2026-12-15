import axios from "axios";

const api = axios.create({
  baseURL: "https://realstate-backend-zxqd.onrender.com/api",
  withCredentials: true,
});

//http://localhost:8000/api
//

export default api;
