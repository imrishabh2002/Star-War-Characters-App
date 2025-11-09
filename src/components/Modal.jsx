import React from 'react'
export default function Modal({open,onClose,children}){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="relative max-w-2xl w-full bg-white rounded-2xl shadow-xl p-6">
        <button className="absolute top-3 right-3 text-gray-600" onClick={onClose}>✕</button>
        {children}
      </div>
    </div>
  )
}
