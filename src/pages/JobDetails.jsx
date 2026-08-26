import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function JobDetails() {
  const { id } = useParams() // Grabs the ID from the URL
  const [job, setJob] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:8080/api/jobs/${id}`)
      .then(res => res.json())
      .then(data => setJob(data))
      .catch(err => console.error("Error:", err))
  }, [id])

  if (!job) return <div className="p-8 text-center text-gray-500 text-xl">Loading job details...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block">&larr; Back to Jobs</Link>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{job.title}</h1>
        <div className="flex gap-4 mb-8">
          <span className="bg-blue-100 text-blue-800 font-semibold px-3 py-1 rounded-full">${job.budget}</span>
          <span className="bg-gray-100 text-gray-800 font-semibold px-3 py-1 rounded-full">{job.type}</span>
          <span className="bg-gray-100 text-gray-800 font-semibold px-3 py-1 rounded-full">{job.expertizeLevel}</span>
        </div>
        
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p className="text-gray-700 whitespace-pre-wrap">{job.description}</p>
      </div>
    </div>
  )
}