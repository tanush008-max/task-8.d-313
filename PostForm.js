// src/components/PostForm.js

import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export default function PostForm({ onPostAdded }) {
  // 🧠 States for form fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("");
  const [loading, setLoading] = useState(false);

  // 🚀 Function to handle Post button click
  const handleSubmit = async (e) => {
    e.preventDefault();
    alert("Form submitted ✅");

    if (!title || !description) {
      alert("Please fill all fields ❗");
      return;
    }

    setLoading(true);

    try {
      // 💾 Save data to Firestore (no image)
      await addDoc(collection(db, "questions"), {
        title,
        description,
        tag,
        createdAt: Timestamp.now(),
      });

      alert("✅ Post added successfully!");

      // 🔁 Clear form
      setTitle("");
      setDescription("");
      setTag("");

      // 🧩 Refresh question list
      if (onPostAdded) onPostAdded();
    } catch (error) {
      console.error("❌ Error adding post:", error);
      alert("Error posting: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-form">
      <h3>Add New Question</h3>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <div>
          <input
            type="text"
            placeholder="Tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post"}
        </button>
      </form>
    </div>
  );
}
