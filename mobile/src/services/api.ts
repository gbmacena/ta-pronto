import axios from "axios";
import { API_URL } from "@env";

const api = axios.create({
  baseURL: API_URL,
  // O servidor pode levar mais de 40 s para acordar.
  timeout: 60000,
});

export default api;
