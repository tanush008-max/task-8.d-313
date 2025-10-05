import { useState } from "react";
import { db } from "../firebase";
import { doc, deleteDoc } from "firebase/firestore";

export default function QuestionCard({ question, onDelete }) {
  const [expanded, setExpanded] = useState(false);

  const handleDelete = async () => {
    await deleteDoc(doc(db, "questions", question.id));
    if (onDelete) onDelete(question.id);
  };

  return (
    <div className="question-card">
      <h3>{question.title}</h3>
      <p><strong>Tag:</strong> {question.tag}</p>
      <p><strong>Date:</strong> {new Date(question.createdAt?.seconds * 1000).toLocaleDateString()}</p>

      {expanded && (
        <div className="details">
          <p>{question.description}</p>
          {question.imageUrl && <img src={question.imageUrl} alt="question" width="200" />}
        </div>
      )}

      <button onClick={() => setExpanded(!expanded)}>
        {expanded ? "Hide Details" : "View Details"}
      </button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
