import axios from 'axios';
const swapi = axios.create({ baseURL: 'https://swapi.dev/api/', timeout: 10000 });

export async function fetchPeople(page = 1, search = ''){
  const q = search ? `&search=${encodeURIComponent(search)}` : '';
  const res = await swapi.get(`/people/?page=${page}${q}`);
  return res.data;
}

export async function fetchResource(url){
  const res = await axios.get(url);
  return res.data;
}

export async function fetchMany(urls = []){
  return Promise.all(urls.map(u => fetchResource(u)));
}
