import axios, { AxiosInstance } from "axios";


const api: AxiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_SITE_URL}/api/`,
});



export const coworkingPlans = async () => await api.get("plans");