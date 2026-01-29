import { useEffect, useState } from "react";

const Dashboard = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          "https://api.github.com/users/manojl07/repos"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch repositories");
        }

        const data = await res.json();
        setRepos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading repositories...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="px-20 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {repos.map(repo => (
        <div
          key={repo.id}
          className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden p-4 flex flex-col"
        >
          <h3 className="text-lg font-semibold">{repo.name}</h3>

          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex-1">
            {repo.description || "No description provided."}
          </p>

          <div className="mt-3 text-sm text-gray-500 flex justify-between">
            <span>⭐ {repo.stargazers_count}</span>
            <span>{repo.language || "N/A"}</span>
          </div>

          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-center bg-blue-600 text-white py-1.5 rounded hover:bg-blue-700 transition"
          >
            View on GitHub
          </a>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
