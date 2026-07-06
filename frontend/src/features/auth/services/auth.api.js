import axiosInstance from "../../../app/config/globalApi";
 


import { setUser } from "../state/auth.slice";

const authApi = axiosInstance.create({
  baseURL: "/api/auth",
  withCredentials: true,
});


export const registerUser = async ({ username, email, password }) => {
  const res = await authApi.post("/register", { username, email, password });
  return res.data;
};

export const loginUser = async ({ email, password }) => {
  const res = await authApi.post("/login", { email, password });
  return res.data;
};


export const currentUser=async()=>{
  const res=await authApi.get('/me')
  return res.data.data
 
  

  



}