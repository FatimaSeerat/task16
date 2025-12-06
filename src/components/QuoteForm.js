// src/components/QuoteForm.js
import { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";

export default function QuoteForm({ editing, setEditing, fetchQuotes }) {
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editing) {
      setText(editing.text);
      setAuthor(editing.author);
    }
  }, [editing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) {
      alert("You must be logged in to save a quote!");
      return;
    }

    setLoading(true);

    try {
      const userId = auth.currentUser.uid;
      const quotesCollection = collection(db, "users", userId, "quotes");

      if (editing) {
        const quoteDoc = doc(db, "users", userId, "quotes", editing.id);
        await updateDoc(quoteDoc, { text: text.trim(), author: author.trim() || "Unknown", date: new Date() });
        setEditing(null);
      } else {
        await addDoc(quotesCollection, { text: text.trim(), author: author.trim() || "Unknown", date: new Date() });
      }

      setText("");
      setAuthor("");
      fetchQuotes();
    } catch (error) {
      alert("Error saving quote: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Quote text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        disabled={loading}
      />
      <input
        type="text"
        placeholder="Author (optional)"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : editing ? "Update Quote" : "Add Quote"}
      </button>
    </form>
  );
}
