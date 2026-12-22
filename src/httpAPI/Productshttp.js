import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL

export async function GetRequest(path) {
  const response = await axios.get(`${API_URL}${path}`)
  return response.data
}   


export async function PostRequest(path, data,config){
    const response =await axios.post(`${API_URL}${path}`,data, config)
        return response.data
    
}

export async function PutRequest(path, data, config) {
  const response = await axios.put(`${API_URL}${path}`, data, config)
  return response.data
}

export async function DeleteRequest(path, config) {
  const response = await axios.delete(`${API_URL}${path}`, config)
  return response.data
}