import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:8080/api/jobs')
      .then(response => response.json())
      .then(data => {
        setJobs(data)
        setLoading(false)
      })
      .catch(error => {
        console.error("Error fetching jobs:", error)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">
          Recent Jobs
        </h1>

        {loading ? (
          <p className="text-gray-500 text-lg">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="text-gray-500 text-lg">No jobs available right now.</p>
        ) : (
          <div className="grid gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {job.title}
                  </h2>
                  <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                    ${job.budget}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {job.description}
                </p>
                
                <div className="flex space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <span className="font-semibold mr-1">Type:</span> {job.type}
                  </span>
                  <span className="flex items-center">
                    <span className="font-semibold mr-1">Expertise:</span> {job.expertizeLevel}
                  </span>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link 
                    to={`/jobs/${job.id}`} 
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors inline-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}