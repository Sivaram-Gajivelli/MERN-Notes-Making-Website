import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router'
import api from '../lib/axios'
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react'

const EditNote = () => {
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const navigate = useNavigate()
  const {id} = useParams()

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get(`/notes/${id}`)
        setNote(res.data)
      } catch (error) {
        console.log("Failed to fetch notes", error)
        toast.error(`Failed to fetch notes from ${id}`)
      } finally {
        setLoading(false)
      }
    }
    fetchNotes()
  }, [id])

  console.log({note})

  const handleDelete = async () => {
    if(!window.confirm("Are you sure you want to delete notes?")) return

    try {
      await api.delete(`/notes/${id}`)
      toast.success("Note deleted successfully")
      navigate("/")
    } catch (error) {
      console.log("Error in handleDelete", error)
      toast.error("Failed to delete note")
    }
  }
  const handleSave = async () => {
    if(!note.title.trim() || !note.description.trim()) {
      toast.error("Please add a title or content")
    }

    setSaving(true)

    try {
      api.put(`/notes/${id}`, note)
      toast.success("Notes updated successfully")
      navigate("/")
    } catch (error) {
      toast.error("Failed to update notes!")
    } finally {
      setSaving(false)
    }
    
  }

  if(loading)
    return(
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    )

  return (
     <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Notes
            </Link>
            <button onClick={handleDelete} className="btn btn-error btn-outline">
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
            </div>
          </div>

          <div className="card bg-base-100">
            <div className="card-body">
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <input
                  type="text"
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32"
                  value={note.description}
                  onChange={(e) => setNote({...note, description:e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className='card-actions justify-end'>
            <button className='btn btn-primary' disabled={saving} onClick={handleSave}>
              {saving ? "Saving..." : "Save Notes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditNote