import { Navbar } from "../components/Navbar"
import { RateLimit } from "../components/RateLimit" 
import NoteCard from "../components/NoteCard"
import api from "../lib/axios"
import NotesNotFound from "../components/NotesNotFound"

import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"

export const Homepage = () => {
  const [isRateLimit, setIsRateLimit] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data } = await api.get("/notes");
        setNotes(data);
        setIsRateLimit(false);
      } catch (error) {
        if ( error.response?.status == 429) {
          setIsRateLimit(true);
          toast.error("Rate limit exceeded.");
        } else {
          toast.error("Failed to fetch notes: " + (error.message || "Unknown error"));
        }
      }finally{
        setLoading(false);
      }
    };
    fetchNotes();
  }, [])
  return (
    <div className="min-h-screen" >
      <Navbar />
      {isRateLimit && <RateLimit />}
      <div className="max-w-7xl mx-auto p-4 mt-6 ">
        {loading && <div className="text-center text-gray-500">Loading notes...</div>}

        {!loading && notes.length === 0 && !isRateLimit && <NotesNotFound />}

        {notes.length > 0 && !isRateLimit && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note)=>(
              < NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
