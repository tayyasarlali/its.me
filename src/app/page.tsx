export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center p-6 min-h-screen text-white font-sans bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
      {/* Profile Card */}
      <div className="p-10 max-w-lg w-full text-gray-900 text-center bg-white rounded-3xl shadow-2xl transition-transform duration-500 transform hover:scale-105">
        {/* Profile Image */}
        <img
          src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400"
          alt="Profile"
          className="mx-auto w-40 h-40 rounded-full border-4 border-pink-500 shadow-lg"
        />

        {/* Name */}
        <h1 className="mt-6 text-4xl font-bold">Tayyasar Lali</h1>

        {/* Intro */}
        <p className="mt-4 text-lg text-gray-600">
          Hi 👋, I’m <span className="font-semibold text-pink-600">Tayyasar</span>.  
          A passionate learner exploring the world of web development, design, and creativity.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <a
            href="#about"
            className="px-6 py-2 text-white bg-pink-600 rounded-full shadow hover:bg-pink-700 transition"
          >
            About Me
          </a>
          <a
            href="#contact"
            className="px-6 py-2 text-white bg-gray-800 rounded-full shadow hover:bg-gray-900 transition"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-white/80">
        <p>© 2025 Tayyasar Lali — Crafted with ❤️</p>
      </footer>
    </main>
  );
}
