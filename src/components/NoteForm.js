import { useState } from 'react';

function NoteForm({ onNoteCreated }) {
  const [patientId, setPatientId] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch('http://localhost:8181/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patientId, content, authorName }),
    });

    if (response.ok) {
      setPatientId('');
      setContent('');
      setAuthorName('');
      onNoteCreated();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>New Note</h2>
      <input
        placeholder="Patient ID"
        value={patientId}
        onChange={(e) => setPatientId(e.target.value)}
        required
      />
      <input
        placeholder="Author Name"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
        required
      />
      <textarea
        placeholder="Note content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button type="submit">Save Note</button>
    </form>
  );
}

export default NoteForm;