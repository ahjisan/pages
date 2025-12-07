import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function App() {

  const savedNotes = getSavedNotes();
  const [myNotes, setMyNotes] = useState(savedNotes);
  function getSavedNotes() {
    try {
      const data = localStorage.getItem("myNotes");
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }


  useEffect(() => {
    localStorage.setItem("myNotes", JSON.stringify(myNotes));
  }, [myNotes]);

  const handleAddNewNote = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const newtext = formData.get("newNote");

    setMyNotes(prev => [
      ...prev,
      { id: prev.length + 1, text: newtext.trim() }
    ]);
  };

  const handleNoteDelete = (id) => {
    const notes = myNotes.filter(note => note.id !== id);
    setMyNotes(notes);
  };

  return (
    <div className="container mx-auto h-screen bg-green-200 text-black">
      <div className="flex items-center justify-center">
        <div>
          <h1 className="mt-12 text-2xl font-semibold mb-3">search your items</h1>

          <form onSubmit={handleAddNewNote}>
            <fieldset className="fieldset">              
              <input type="text" className="input bg-orange-100" placeholder="search here" name="newNote" />
              <button type="submit" className="btn btn-neutral shadow-sm! bg-blue-300 text-black">Add to card</button>
            </fieldset>
          </form>

          <div className="mt-4">
            <ul className="list bg-white rounded-box shadow-md">
              {
                myNotes.map((note) => (
                  <li className="list-row" key={note.id}>
                    <div>{note.id} - {note.text}</div>
                    <button onClick={() => handleNoteDelete(note.id)}>
                     🚫 </button>
                  </li>
                ))
              }
            </ul>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App;