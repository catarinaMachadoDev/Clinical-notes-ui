import { useState, useEffect } from 'react';
import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';

function App() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const response = await fetch('http://localhost:8181/api/notes');
    const data = await response.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8181/api/notes/${id}`, { method: 'DELETE' });
    fetchNotes();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Clinical Notes Dashboard</h1>
      <NoteForm onNoteCreated={fetchNotes} />
      <NoteList notes={notes} onDelete={handleDelete} />
    </div>
  );
}

export default App;