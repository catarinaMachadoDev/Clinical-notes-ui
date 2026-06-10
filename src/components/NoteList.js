import './NoteList.css';

function NoteList({ notes, onDelete }) {
  if (notes.length === 0) {
    return <p>No notes found.</p>;
  }

  return (
    <div className="note-list">
      <h2>Clinical Notes</h2>
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <p><strong>Patient ID:</strong> {note.patientId}</p>
          <p><strong>Author:</strong> {note.authorName}</p>
          <p><strong>Note:</strong> {note.content}</p>
          <p className="note-date"><strong>Created:</strong> {new Date(note.createdAt).toLocaleString()}</p>
          <button className="btn-delete" onClick={() => onDelete(note.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default NoteList;