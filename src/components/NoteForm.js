import { useState } from 'react';
import './NoteForm.css';

function NoteForm({ onNoteCreated }) {
  const [patientId, setPatientId] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!patientId || !authorName || !content) {
  setError('All fields are required.');
  return;
}

if (!/^[a-zA-Z0-9-]+$/.test(patientId)) {
  setError('Patient ID can only contain letters, numbers and hyphens.');
  return;
}

if (!/^[a-zA-Z\s]+$/.test(authorName)) {
  setError('Author name can only contain letters.');
  return;
}

if (content.length < 10) {
  setError('Note content must be at least 10 characters.');
  return;
}

    const response = await fetch('http://localhost:8181/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patientId, content, authorName }),
    });

    if (response.ok) {
      setPatientId('');
      setContent('');
      setAuthorName('');
      setSuccess(true);
      onNoteCreated();
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>New Note</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">Note saved successfully!</p>}
      <div className="form-row">
        <input
          className="form-input"
          placeholder="Patient ID"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
        />
        <input
          className="form-input"
          placeholder="Author Name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
        />
      </div>
      <textarea
        className="form-textarea"
        placeholder="Note content (minimum 10 characters)"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button className="btn-primary" type="submit">Save Note</button>
    </form>
  );
}

export default NoteForm;