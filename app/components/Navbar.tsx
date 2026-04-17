export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-6 bg-[#f8f5f2] border-b border-[#e5e0db]">
      
      <h1 className="text-lg tracking-[0.2em] text-[#222]">
        EDAM STUDIO
      </h1>

      <div className="flex text-sm text-[#666]">
        <a href="/" className="mr-8 hover:text-black transition">
          Home
        </a>
        <a href="/portfolio" className="mr-8 hover:text-black transition">
          Portfolio
        </a>
        <a href="/contact" className="hover:text-black transition">
          Contact
        </a>
      </div>

    </nav>
  );
}