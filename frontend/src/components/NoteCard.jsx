import { Link } from 'react-router'
import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import api from "../lib/axios"
import { toast } from 'react-hot-toast';

function NoteCard({ note, setNotes }) {

  const handleDelete = async (e, noteId) => {
    e.preventDefault();
    // Implement delete functionality here
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }
      try {
        api.delete(`/notes/${noteId}`);
        setNotes(prevNotes => prevNotes.filter(note => note._id !== noteId));
        toast.success("Note deleted successfully.",{
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
        iconTheme: {
          primary: '#4CAF50',
          secondary: '#fff',
        },
        duration: 3000,
        icon: '🚮',
      });
      } catch (error) {
        toast.error("Failed to delete note.", {
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
          iconTheme: {
            primary: '#f44336',
            secondary: '#fff',
          },
        });
      }
    
    console.log("Delete note with ID:", noteId);
  }

  return (
    <Link to = {'note/'+note._id}
      className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid  border-green-700">
        
      <div className="card-body">
        <h2 className="card-title text-base-content">{note.title}</h2>
        <p className='text-base-content/70 line-clamp-3'>{note.content.substring(0, 100)}...</p>
        <div className="card-actions justify-between items-center mt-4">
            <span className="text-sm text-base-content/60">{new Date(note.createdAt).toLocaleDateString()}</span>
            <div className="flex items-center gap-1 ">
                <PenSquareIcon className='size-4 text-base-content/60' />
                <button className='btn btn-ghost btn-xs text-error' onClick={(e) => handleDelete(e, note._id)}>
                    <Trash2Icon className='size-4 text-error'/>
                </button>
            </div>
        </div>
      </div>
    </Link>
  )
}
export default NoteCard