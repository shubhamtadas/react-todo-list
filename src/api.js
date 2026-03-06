import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_MOCKAPI_BASE_URL,
  headers: { "content-type": "application/json" },
  timeout: 5000,
});

http.interceptors.response.use(({ data }) => data);

export const api = {
  todos: {
    getAll(params = {}) {
      return http.get("todo", { params })
        .catch((error) =>
          error?.response.status === 404 ? [] : Promise.reject(error)
        );
    },

    create(data) {
      return http.post("todo", data);
    },

    update(id, data) {
      return http.put(`todo/${id}`, data);
    },

    delete(id) {
      return http.delete(`todo/${id}`);
    },
  },
};