
import axios from "axios";

export const api = axios.create({
  baseURL: "https://to-dos-api.softclub.tj/api",
});
