import api from "../axios";

export async function getPosts() {
  const response = await api.get("/category");
  console.log("response", response);
  return response.data;
}

export async function createPost(payload: any) {
  try {
    const response = await api.post("/category", payload);
    return response.data;
  } catch (error: any) {
    console.log("status:", error?.response?.status);
    console.log("data:", error?.response?.data);
    console.log("payload:", payload);
    throw error;
  }
}

export async function updatePost(id: any, payload: any) {
  const response = await api.put(`/category/${id}`, payload);
  return response.data;
}

export async function deletePost(id: any) {
  const response = await api.delete(`/category/${id}`);
  return response.data;
}
