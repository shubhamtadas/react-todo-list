const BASE_URL = import.meta.env.VITE_MOCKAPI_BASE_URL;

export const api = {
  todos: {
    async getAll(params = {}) {
      const searchParams = new URLSearchParams(params).toString();

      const response = await fetch(`${BASE_URL}todo?${searchParams}`, {
        method: "GET",
        headers: { "content-type": "application/json" },
      });
      if (response.ok) return response.json();
      if (response.status === 404) return [];
    },

    async create(data) {
      const response = await fetch(`${BASE_URL}todo`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      return !!response.ok && response.json();
    },

    async update(id, data) {
      const response = await fetch(`${BASE_URL}todo/${id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      return !!response.ok && response.json();
    },

    async delete(id) {
      const response = await fetch(`${BASE_URL}todo/${id}`, {
        method: "DELETE",
      });
      return !!response.ok && response.json();
    },
  },
};