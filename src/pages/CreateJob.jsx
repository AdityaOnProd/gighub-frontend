import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function CreateJob() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState('')
  const [type, setType] = useState('fixed')
  const [expertizeLevel, setExpertizeLevel] = useState('beginner')
  
  // 1. New state for the Category! (Defaulting to ID 1)
  const [categoryId, setCategoryId] = useState('1')

  if (!user) {
    return (
      <div className="p-8 text-center mt-10">
        <h2 className="text-2xl font-bold text-gray-700">You must be logged in to post a job.</h2>
        <button onClick={() => navigate('/login')} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Go to Login</button>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // 2. Attach the category as a nested object so Spring Boot can map it automatically!
    const newJob = { 
        title, 
        description, 
        budget: parseFloat(budget), 
        type, 
        expertizeLevel,
        category: { id: parseInt(categoryId) } // This fixes the SQL error!
    }

    try {
      const response = await fetch('http://localhost:8080/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(newJob)
      })

      if (response.ok) {
        const savedJob = await response.json()
        navigate(`/jobs/${savedJob.id}`)
      } else {
        alert("Failed to post the job. Check the console.")
      }
    } catch (error) {
      console.error("Error:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Post a New Job</h1>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Job Title</label>
            <input type="text" required value={title} onChange={e => setTitle(e.target.value)} 
                   className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          {/* 3. Added Category Dropdown */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Category</label>
              <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                {/* Assuming you have categories 1, 2, and 3 in your DB. If you have different IDs, update the values here! */}
                <option value="1">Web Development</option>
                <option value="2">Graphic Design</option>
                <option value="3">Digital Marketing</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Budget ($)</label>
              <input type="number" required min="1" value={budget} onChange={e => setBudget(e.target.value)} 
                     className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Payment Type</label>
              <select value={type} onChange={e => setType(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                <option value="fixed">Fixed Price</option>
                <option value="hourly">Hourly Rate</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Expertise Level</label>
              <select value={expertizeLevel} onChange={e => setExpertizeLevel(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Description</label>
            <textarea required rows="5" value={description} onChange={e => setDescription(e.target.value)} 
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">
            Post Job
          </button>
        </form>
      </div>
    </div>
  )
}