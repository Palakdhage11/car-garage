export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-purple-600 text-white">
      <h1 className="text-xl font-bold">MyApp</h1>

      <div className="space-x-4">
        <a href="/" className="hover:underline">Home</a>
        <a href="/login" className="hover:underline">Login</a>
      </div>
    </nav>
  );
}