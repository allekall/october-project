import axios from "axios";

const apiClient = axios.create({
    baseURL: "https://68ae8d75b91dfcdd62b97a18.mockapi.io/"
})

export default apiClient