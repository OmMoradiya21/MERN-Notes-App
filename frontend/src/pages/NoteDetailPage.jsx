import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import api from "../lib/axios"
import { toast } from "react-hot-toast"
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

export const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
      const fetchNote = async () => {
        try {
          const res = await api.get(`/notes/${id}`);
          setNote(res.data);
          
        } catch (error) {
          console.error("Failed to fetch note:", error);
          toast.error("Failed to fetch note: " + error.message,{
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
          navigate("/");
        } finally {
          setLoading(false);
        }
      }
      fetchNote();
      console.log("Note ID from URL:", note , " with ID: " + id);
  }, [id, navigate]);
  console.log("Note state:", note);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-8 text-gray-500" />
        <div className="text-gray-500">Loading note...</div>
      </div>
    )
  }
  const handleDelete = async (e, noteId) => {
    e.preventDefault();
    // Implement delete functionality here
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }
      try {
        api.delete(`/notes/${noteId}`);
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
      navigate("/");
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
  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put(`/notes/${id}`, note);  
      toast.success("Note updated successfully.",{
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
        icon: '✅',
      });
      navigate("/");
    } catch (error) {
      toast.error("Failed to save note.", {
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
    } finally {
      setSaving(false);
    }
  }
    return (
      <div className="min-h-screen  bg-black">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">

          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost btn-outline ">
            <ArrowLeftIcon className="h-5 w-5 " />
            Back to Notes
            </Link>

          <button onClick={(e) => handleDelete(e, id)} className="btn btn-error btn-outline">
          <Trash2Icon className="h-5 w-5" />
          Delete Note
          </button>
          
          </div>
          
          <div className="card bg-base-100">
            <div className="card-body">
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
                </div>

                <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32"
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>


              <div className="card-actions justify-end">
                <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>
                </div>
              </div>
          </div>

        </div>
      </div>
    )
  };
