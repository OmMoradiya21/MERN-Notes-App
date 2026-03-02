import axios from "axios";
import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react"
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import api from "../lib/axios";

export const Createpage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/notes", {
        title,
        content
      });
      console.log("Note created:", { title, content });
      toast.success("Note created successfully!", {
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
      });
      navigate("/");

    } catch (error) {
      console.error("Error creating note:", error);
      if (error.response.status === 429) {
        toast.error("Rate limit exceeded. Please try again later.", {
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
          iconTheme: {
            primary: '#FF5722',
            secondary: '#fff',
          },
          duration: 3000,
        });
      }else {
        toast.error("Failed to create note!",{
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
        iconTheme: {
          primary: '#FF5722',
          secondary: '#fff',
        },
        duration: 3000,
      });
      }
    } finally {
      setLoading(false);
      // setTitle("");
      // setContent("");
    }
  };
  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to = "/" className="btn btn-ghost mb-4">
          <ArrowLeftIcon className="size-4 mr-1" />
          Back to Home
          </Link>  
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create a New Note</h2>
              <form onSubmit={handleSubmit}>
                  <div className="form-control mb-4">
                      <label className="label">
                        <span className="label-text">Title</span>
                      </label>
                      <input type="text" 
                      placeholder="Note Title"
                      className="input input-bordered"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                       />
                       </div>
                    <div className="form-control mb-4">
                      <label className="label">
                        <span className="label-text">
                          Content
                        </span>
                      </label>
                      <textarea placeholder="write your note here..."
                      className="textarea textarea-bordered h-32"
                      value={content}
                      onChange={(e)=> setContent(e.target.value)}
                      />
                    </div>
                    <div className="card-actions justify-end">
                      <button type="submit" className="btn btn-primary" disabled={loading || title.trim() === "" || content.trim() === ""}>
                        {loading ? "Creating..." : "Create Note"}
                      </button>
                    </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
