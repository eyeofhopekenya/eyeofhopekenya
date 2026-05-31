export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between">
        <h1 className="font-bold text-xl">
          Eye of Hope Kenya
        </h1>

        <ul className="flex gap-6">
          <li>Home</li>
          <li>About</li>
          <li>Programs</li>
          <li>Badminton Club</li>
          <li>Donate</li>
          <li>Contact</li>
        </ul>
      </div>
    </nav>
  );
}