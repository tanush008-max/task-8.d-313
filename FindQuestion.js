// src/components/FindQuestion.js
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import PostForm from "./PostForm";
import QuestionCard from "./QuestionCard";

function FindQuestion() {
  const [questions, setQuestions] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchQuestions = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "questions"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setQuestions(data);
    } catch (error) {
      console.error("❌ Error fetching questions:", error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div className="find-question">
      <h2>Find Questions</h2>
      <input
        placeholder="Search by title"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <PostForm onPostAdded={fetchQuestions} />

      {questions
        .filter((q) =>
          q.title.toLowerCase().includes(filter.toLowerCase())
        )
        .map((q) => (
          <QuestionCard key={q.id} question={q} onDelete={fetchQuestions} />
        ))}
    </div>
  );
}

export default FindQuestion;
