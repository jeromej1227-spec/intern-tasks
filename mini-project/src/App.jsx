import { useState } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addOrUpdateNote = () => {
    if (note.trim() === "") return;

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editIndex] = note;
      setNotes(updatedNotes);
      setEditIndex(null);
    } else {
      setNotes([...notes, note]);
    }

    setNote("");
  };

  const editNote = (index) => {
    setNote(notes[index]);
    setEditIndex(index);
  };

  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  return (
    <div>
      <h1>Notes App</h1>

      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Enter note"
      />

      <button onClick={addOrUpdateNote}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul>
        {notes.map((item, index) => (
          <li key={index}>
            {item}

            <button onClick={() => editNote(index)}>
              Edit
            </button>

            <button onClick={() => deleteNote(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;