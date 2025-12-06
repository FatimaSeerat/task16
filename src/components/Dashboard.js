// src/components/Dashboard.js
import { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import QuoteForm from "./QuoteForm";

export default function Dashboard({ user }) {
  const [quotes, setQuotes] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchQuotes = async () => {
    if (!auth.currentUser) return;
    const quotesCollection = collection(db, "users", auth.currentUser.uid, "quotes");
    const snapshot = await getDocs(quotesCollection);
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    // Sort by newest first
    data.sort((a, b) => b.date.toMillis() - a.date.toMillis());
    setQuotes(data);
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quote?")) return;
    await deleteDoc(doc(db, "users", auth.currentUser.uid, "quotes", id));
    fetchQuotes();
  };

  return (
    <div className="dashboard">
      <h2>Your Quotes</h2>
      <QuoteForm editing={editing} setEditing={setEditing} fetchQuotes={fetchQuotes} />
      <div className="quotes-list">
        {quotes.map((q) => (
          <div key={q.id} className="quote-card">
            <p>"{q.text}"</p>
            <p><i>- {q.author || "Unknown"}</i></p>
            <button className="edit" onClick={() => setEditing(q)}>Edit</button>
            <button className="delete" onClick={() => handleDelete(q.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
