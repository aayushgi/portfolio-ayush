export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-gray-800 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold text-white">
          Ayush.
        </h1>

        <ul className="hidden md:flex gap-10 text-gray-300">

          <li className="hover:text-blue-400 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-blue-400 cursor-pointer transition">
            About
          </li>

          <li className="hover:text-blue-400 cursor-pointer transition">
            Skills
          </li>

          <li className="hover:text-blue-400 cursor-pointer transition">
            Projects
          </li>

          <li className="hover:text-blue-400 cursor-pointer transition">
            Contact
          </li>

        </ul>

      </div>

    </nav>
  );
}