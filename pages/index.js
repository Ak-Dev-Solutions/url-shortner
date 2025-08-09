import { useState } from "react";

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setShortUrl("");
    setLoading(true);

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ longUrl }),
      });

      const data = await res.json();

      if (res.ok) {
        setShortUrl(data.shortUrl);
      } else {
        alert(data.error || "URL shortener failed.");
      }
    } catch {
      alert("Network error, try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-10">
        <h1 className="text-5xl font-extrabold text-center text-gray-900 mb-10">
          URL Shortener
        </h1>

        <form onSubmit={handleSubmit} className="space-y-7">
          <input
            type="url"
            placeholder="Paste your link here (start with http)"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            required
            className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-6 focus:ring-purple-400 transition text-lg"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-semibold text-white text-lg ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-purple-700 hover:bg-purple-800"
            } transition`}
          >
            {loading ? "Shortening..." : "Shorten URL"}
          </button>
        </form>

        {shortUrl && (
          <div className="mt-10 p-5 bg-purple-50 border border-purple-300 rounded-2xl text-center break-words text-lg">
            <p className="mb-3 font-semibold text-purple-700">
              Your shortened URL:
            </p>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-900 underline font-semibold"
            >
              {shortUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
