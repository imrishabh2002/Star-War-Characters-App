import React, { useEffect, useState } from 'react'
import { fetchPeople, fetchResource, fetchMany } from './api'
import CharacterCard from './components/CharacterCard'
import Modal from './components/Modal'
import { formatDateISOToDDMMYYYY, toMeters, toKg } from './utils'
import { AuthProvider, useAuth } from './AuthContext'
import Login from './Login'

function InnerApp(){
  const { user, logout } = useAuth();
  const [page,setPage] = useState(1)
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(null)
  const [people,setPeople] = useState([])
  const [count,setCount] = useState(0)
  const [selectedDetails,setSelectedDetails] = useState(null)
  const [speciesMap,setSpeciesMap] = useState({})
  const [query,setQuery] = useState('')
  const [filterSpecies,setFilterSpecies] = useState('')

  useEffect(()=>{ loadPage(page) },[page])

  async function loadPage(p){
    setLoading(true); setError(null)
    try{
      const data = await fetchPeople(p)
      setCount(data.count)
      setPeople(data.results)
      const speciesUrls = Array.from(new Set(data.results.flatMap(r=>r.species)))
      const speciesData = await fetchMany(speciesUrls.filter(Boolean))
      const map = {}
      speciesData.forEach(s=>{ if(s && s.url) map[s.url]=s.name })
      setSpeciesMap(map)
    }catch(err){
      setError(err.message || 'Failed to load')
    }finally{
      setLoading(false)
    }
  }

  async function openDetails(person){
    setSelectedDetails(null)
    try{
      const homeworld = person.homeworld ? await fetchResource(person.homeworld) : null
      const speciesData = person.species.length ? await fetchMany(person.species) : []
      setSelectedDetails({ person, homeworld, speciesData })
    }catch(e){
      console.error(e)
      setSelectedDetails({ person })
    }
  }

  const filtered = people.filter(p=> p.name.toLowerCase().includes(query.toLowerCase()) && ( !filterSpecies || (p.species[0] ? speciesMap[p.species[0]]===filterSpecies : false) ))

  if(!user) return <Login />

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white p-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">Star Wars Characters</h1>
          <div className="flex items-center gap-4">
            <div className="text-sm">Signed in: {user.username}</div>
            <button onClick={logout} className="px-3 py-1 bg-white text-black font-semibold hover:font-bold rounded">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4">
        <section className="my-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
            <div>
              <h2 className="text-lg font-semibold">Characters (page {page})</h2>
              <div className="text-sm text-gray-600">Total: {count}</div>
            </div>
            <div className="flex gap-2 items-center">
              <input placeholder="Search by name" value={query} onChange={e=>setQuery(e.target.value)} className="border p-2 rounded" />
              <select value={filterSpecies} onChange={e=>setFilterSpecies(e.target.value)} className="border p-2 rounded">
                <option value="">All species</option>
                {Object.values(speciesMap).filter(Boolean).map(s=> <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {loading && <div className="p-6 bg-white rounded shadow text-center">Loading...</div>}
          {error && <div className="p-6 bg-red-100 rounded shadow text-center">Error: {error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map(p=>(
              <CharacterCard key={p.url} person={p} speciesName={p.species[0] ? speciesMap[p.species[0]] : undefined } onOpen={()=>openDetails(p)} />
            ))}
          </div>

          <div className="flex items-center justify-between mt-6">
            <div>
              <button className="px-4 py-2 rounded bg-white shadow" onClick={()=>setPage(s=>Math.max(1,s-1))} disabled={page===1}>Prev</button>
              <button className="ml-2 px-4 py-2 rounded bg-white shadow" onClick={()=>setPage(s=>s+1)} disabled={page*10 >= count}>Next</button>
            </div>
            <div className="text-sm text-gray-600">Page size: 10</div>
          </div>
        </section>
      </main>

      <Modal open={!!selectedDetails} onClose={()=>setSelectedDetails(null)}>
        {selectedDetails ? <Details data={selectedDetails} /> : <div className="p-4">Loading...</div>}
      </Modal>
    </div>
  )
}

export default function App(){
  return (
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  )
}

function Details({data}){
  const person = data.person
  const homeworld = data.homeworld
  const speciesData = data.speciesData || []

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">{person.name}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p><strong>Height:</strong> {toMeters(person.height)}</p>
          <p><strong>Mass:</strong> {toKg(person.mass)}</p>
          <p><strong>Birth year:</strong> {person.birth_year}</p>
          <p><strong>Date added:</strong> {formatDateISOToDDMMYYYY(person.created)}</p>
          <p><strong>Number of films:</strong> {person.films?.length ?? 0}</p>
          <p><strong>Species:</strong> {speciesData?.map(s=>s.name).join(', ') || 'Unknown'}</p>
        </div>
        <div>
          <h3 className="font-semibold">Homeworld</h3>
          {homeworld ? (
            <div>
              <p><strong>Name:</strong> {homeworld.name}</p>
              <p><strong>Terrain:</strong> {homeworld.terrain}</p>
              <p><strong>Climate:</strong> {homeworld.climate}</p>
              <p><strong>Population:</strong> {homeworld.population}</p>
            </div>
          ) : <div>No homeworld info</div>}
        </div>
      </div>
    </div>
  )
}
