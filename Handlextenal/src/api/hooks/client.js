import axios from "axios";

export const api  = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 3000,
  headers:{
    type: "application/json"
  }

})

