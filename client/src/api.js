import axios from "axios"

const api = axios.create({ baseURL: "/api" })

export const getError = (err) =>
  err.response?.data?.message || "Something went wrong. Please try again."

export default api
