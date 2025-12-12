import axios from 'axios';

const API = axios.create({ baseURL: 'https://memories-backend-8552.onrender.com/' });

export const fetchPosts = () => API.get('/posts');
export const createPost = (newPost) => API.post('/posts', newPost);
export const deletePost = (id) => API.delete(`/posts/${id}`);
export const likePost = (id) => API.patch(`/posts/${id}/likePost`);
export const updatePost = (id,updatedPost) => API.patch(`/posts/${id}` , updatedPost);


