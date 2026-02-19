import { api } from "./client"; // ✅ correct

// GET users (with optional search - frontend side filter later)
export const getUsers = () => api.get("/users").then((r) => r.data);
console.log(getUsers);

// POST example (JSONPlaceholder creates fake response)
export const createUser = (payload) =>
  api.post("/users", payload).then((r) => r.data);
