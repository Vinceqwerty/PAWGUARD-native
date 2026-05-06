import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://192.168.100.6:8000/api'; // use your local IP, not localhost

const getToken = () => AsyncStorage.getItem('token');

async function request(method, path, body = null) {
  const token = await getToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Token ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  const data = await res.json();
  if (!res.ok) throw data; // throw the error object so callers can read it
  return data;
}

// Auth
export const register = (body) => request('POST', '/register/', body);
export const login    = (body) => request('POST', '/login/', body);
export const logout   = ()     => request('POST', '/logout/');

// Dogs CRUD
export const getDogs   = ()         => request('GET',    '/dogs/');
export const getDog    = (id)       => request('GET',    `/dogs/${id}/`);
export const createDog = (body)     => request('POST',   '/dogs/', body);
export const updateDog = (id, body) => request('PUT',    `/dogs/${id}/`, body);
export const deleteDog = (id)       => request('DELETE', `/dogs/${id}/`);