export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-10">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-6">
          About URL Shortener
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Our URL Shortener app helps you create clean, short, and easy-to-share links quickly and securely. Whether you want to simplify sharing a long URL on social media, email, or messaging apps, our service makes it simple and efficient.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Built with modern web technologies including Next.js and Tailwind CSS, this app ensures fast performance and a great user experience across all devices.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed">
          We respect your privacy — your data stays secure and is only used to provide URL shortening services.
        </p>
      </div>
    </div>
  );
}
