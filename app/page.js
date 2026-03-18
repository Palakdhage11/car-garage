import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />

      <main className="text-center p-10">
        <h1 className="text-3xl font-bold">Welcome to MyApp</h1>
        <p className="mt-4">This is homepage</p>
      </main>

      <Footer />
    </>
  );
}