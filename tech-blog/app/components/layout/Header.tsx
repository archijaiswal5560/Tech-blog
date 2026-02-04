export default function Header() {
  return (
    <header className="bg-black text-white">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        
        <h1 className="text-xl font-bold">Tech Blog</h1>

        <ul className="flex gap-6">
          <li className="cursor-pointer hover:text-gray-300">Home</li>
          <li className="cursor-pointer hover:text-gray-300">Categories</li>
          <li className="cursor-pointer hover:text-gray-300">About</li>
        </ul>

      </nav>
    </header>
  );
}
