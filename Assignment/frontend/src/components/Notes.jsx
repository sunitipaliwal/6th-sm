import { useState } from "react"

function Notes() {
  const [showInput, setShowInput] = useState(false)
  const [note, setNote] = useState("")
  const [data, setData] = useState([])

  const createNote = async () => {
    await fetch("http://localhost:5000/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: note }),
    })
    setNote("")
  }

  const readNotes = async () => {
    const res = await fetch("http://localhost:5000/read")
    const result = await res.json()
    setData(result)
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">FS Model for Notes</h1>

      <div className="space-x-4 mb-4">
        <button
          onClick={() => setShowInput(true)}
          className="bg-blue-600 text-white px-4 py-2"
        >
          FS Create
        </button>

        <button
          onClick={readNotes}
          className="bg-green-600 text-white px-4 py-2"
        >
          FS Read
        </button>
      </div>

      {showInput && (
        <div className="mb-4">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="border w-full p-2"
          />
          <button
            onClick={createNote}
            className="bg-black text-white px-4 py-2 mt-2"
          >
            Create
          </button>
        </div>
      )}

      <div>
        {data.map((n, i) => (
          <p key={i} className="border p-2 mb-2">
            {n}
          </p>
        ))}
      </div>
    </div>
  )
}

export default Notes
