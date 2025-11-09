import React from 'react';
import { getPicsumForId } from '../utils';

const speciesColor = (name) => {
  if(!name) return 'bg-slate-100';
  const map = { Human: 'bg-yellow-100', Droid: 'bg-blue-100', Wookiee: 'bg-red-100' };
  return map[name] ?? 'bg-green-100';
}

export default function CharacterCard({person,speciesName,onOpen}){
  const id = person.url.split('/').filter(Boolean).pop();
  const imageUrl = getPicsumForId(id);
  return (
    <div className={`rounded-xl overflow-hidden shadow-md ${speciesColor(speciesName)}`}>
      <button onClick={onOpen} className="text-left w-full group">
        <img src={imageUrl} alt={person.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-200" />
        <div className="p-4">
          <h3 className="text-lg font-semibold">{person.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{speciesName ?? 'Unknown species'}</p>
        </div>
      </button>
    </div>
  )
}
