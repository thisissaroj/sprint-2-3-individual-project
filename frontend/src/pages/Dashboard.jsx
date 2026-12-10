import { useEffect, useState } from "react";
import { getCurrentUser } from "../utils/api";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (error) {
        setError(error.message);
      }
    }

    loadUser();
  }, []);

  if (error) return <p>{error}</p>;
  if (!user) return <p>Loading dashboard...</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Welcome, {user.name}!</h1>

      <div className="mt-6 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Your Profile</h2>

        <p className="mt-4">Username: {user.name}</p>
        <p>Role: {user.role}</p>
        <p>
          Account Created:{" "}
          {new Date(user.created_at).toLocaleString()}
        </p>
      </div>
    </div>
  );
}