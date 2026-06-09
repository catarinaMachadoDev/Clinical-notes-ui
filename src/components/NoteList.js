function NoteList({ notes, onDelete }) {
  if (notes.length === 0) {
    return <p>No notes found.</p>;
  }

  return (
    <div>
      <h2>Clinical Notes</h2>
      {notes.map((note) => (
        <div key={note.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <p><strong>Patient ID:</strong> {note.patientId}</p>
          <p><strong>Author:</strong> {note.authorName}</p>
          <p><strong>Note:</strong> {note.content}</p>
          <p><strong>Created:</strong> {new Date(note.createdAt).toLocaleString()}</p>
          <button onClick={() => onDelete(note.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default NoteList;