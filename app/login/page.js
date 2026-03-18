import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  return (
    <>
      <Navbar />

      <div className="flex justify-center items-center h-[70vh]">
        <div className="bg-white p-6 rounded shadow-md w-80">
          <h2 className="text-xl font-bold mb-4">Login</h2>

          <input
            type="text"
            placeholder="Username"
            className="w-full mb-3 p-2 border rounded"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-3 p-2 border rounded"
          />

          <button className="w-full bg-purple-600 text-white p-2 rounded">
            Login
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}