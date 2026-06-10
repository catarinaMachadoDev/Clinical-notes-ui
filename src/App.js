import { useState, useEffect } from 'react';
import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');

  const fetchNotes = async () => {
    const response = await fetch('http://localhost:8181/api/notes');
    const data = await response.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    await fetch(`http://localhost:8181/api/notes/${id}`, { method: 'DELETE' });
    fetchNotes();
  };

  const filteredNotes = notes.filter(note =>
    note.patientId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="app-header">
        <div>
          <h1>🏥 Clinical Notes Dashboard</h1>
          <p>Manage and track patient clinical notes securely</p>
        </div>
      </div>
      <div className="app">
        <NoteForm onNoteCreated={fetchNotes} />
        <div className="search-bar">
          <input
            className="form-input"
            placeholder="Search by Patient ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <NoteList notes={filteredNotes} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;