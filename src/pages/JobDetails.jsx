import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function JobDetails() {
  const { id } = useParams()
  const { user } = useContext(AuthContext)
  
  const [job, setJob] = useState(null)
  
  // Bid Form State
  const [price, setPrice] = useState('')
  const [deadline, setDeadline] = useState('') 
  const [proposal, setProposal] = useState('')
  const [bidMessage, setBidMessage] = useState('')

  // NEW: State to hold fetched bids for the author
  const [bids, setBids] = useState([])

  // 1. Fetch the Job Details
  useEffect(() => {
    fetch(`http://localhost:8080/api/jobs/${id}`)
      .then(res => res.json())
      .then(data => setJob(data))
      .catch(err => console.error("Error:", err))
  }, [id])

  // 2. NEW: Fetch Bids (Only runs if the logged-in user is the job author)
  useEffect(() => {
    if (job && user && job.author?.email === user.email) {
      fetch(`http://localhost:8080/api/bids/job/${id}`, {
        credentials: 'include' // Must send session cookie!
      })
        .then(res => {
            if (res.ok) return res.json()
            throw new Error("Failed to fetch bids")
        })
        .then(data => {
            if (Array.isArray(data)) setBids(data)
        })
        .catch(err => console.error(err))
    }
  }, [job, user, id])

  const handleBidSubmit = async (e) => {
    e.preventDefault()
    setBidMessage('')

    try {
      const response = await fetch(`http://localhost:8080/api/bids/job/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ price: parseFloat(price), deadline: deadline.toString(), proposal: proposal }) 
      })

      if (response.ok) {
        setBidMessage("Success! Your bid has been placed.")
        setPrice(''); setDeadline(''); setProposal('');
      } else {
        const errorData = await response.json()
        setBidMessage(errorData.error || "Failed to submit bid.")
      }
    } catch (err) {
      setBidMessage("Error connecting to server.")
    }
  }

  if (!job) return <div className="p-8 text-center text-gray-500 text-xl">Loading job details...</div>

  const isAuthor = user && job.author?.email === user.email

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Job Details Card */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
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

        {/* Dynamic Bottom Section: Bidding Form OR Bids List */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          
          {!user ? (
            <>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Submit a Proposal</h2>
                <p className="text-gray-600">You must <Link to="/login" className="text-blue-600 underline">log in</Link> to submit a bid.</p>
            </>
          ) : isAuthor ? (
            /* NEW: If user is the author, show the proposals! */
            <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Proposals ({bids.length})</h2>
                {bids.length === 0 ? (
                    <p className="text-gray-500">No one has bid on this job yet.</p>
                ) : (
                    <div className="space-y-4">
                        {bids.map(bid => (
                            <div key={bid.id} className="border border-gray-200 rounded-lg p-5">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-bold text-lg">{bid.user?.name || "Freelancer"}</h3>
                                        <p className="text-sm text-gray-500">Delivery: {bid.deadline}</p>
                                    </div>
                                    <span className="bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full">
                                        ${bid.price}
                                    </span>
                                </div>
                                <p className="text-gray-700 mb-4">{bid.proposal}</p>
                                <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors">
                                    Accept Proposal
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </>
          ) : (
            /* If user is logged in but NOT the author, show the Bidding Form */
            <>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Submit a Proposal</h2>
                <form onSubmit={handleBidSubmit} className="space-y-4 max-w-md">
                {bidMessage && <div className="bg-blue-50 text-blue-700 p-3 rounded">{bidMessage}</div>}
                
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Your Bid Amount ($)</label>
                    <input type="number" required min="1" value={price} onChange={e => setPrice(e.target.value)} 
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Delivery Time (e.g., "5 Days")</label>
                    <input type="text" required value={deadline} onChange={e => setDeadline(e.target.value)} 
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Cover Letter / Proposal</label>
                    <textarea required rows="4" value={proposal} onChange={e => setProposal(e.target.value)} 
                            placeholder="Why are you the best fit for this job?"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                </div>

                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                    Submit Bid
                </button>
                </form>
            </>
          )}
        </div>
        
      </div>
    </div>
  )
}