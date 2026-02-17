const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-black/40 backdrop-blur-md border-b border-green-500/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <a
  href="#home"
  className="text-xl font-bold text-green-400 hover:scale-105 transition"
>
  &lt;/&gt; Alex
</a>


        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#about" className="hover:text-green-400 transition">
            About
          </a>

          <a href="#skills" className="hover:text-green-400 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-green-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-green-400 transition">
            Contact
          </a>
        </div>

        <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:scale-105 transition">
          Hire Me
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
