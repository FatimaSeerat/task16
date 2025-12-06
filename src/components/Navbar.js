// src/components/Navbar.js
import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Navbar({ user }) {
  return (
    <nav>
      <div>
        <Link to="/">QuoteKeeper</Link>
      </div>
      <div>
        {user ? (
          <>
            <span>Hello, {user.email}</span>
            <button onClick={() => signOut(auth)}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
