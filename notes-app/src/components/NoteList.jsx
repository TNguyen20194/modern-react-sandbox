import Note from "./Note";

const NoteList = ({ notes, deleteNote, borderColors }) => {
  if (notes.length === 0) {
    return <p className="text-center text-gray500">No Notes Yet</p>;
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <Note
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          borderColors={borderColors}
        />
      ))}
    </div>
  );
};

export default NoteList;
