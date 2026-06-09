import { Footer } from "../../components/Footer";
import { ManagedMediaRow } from "../../components/ManagedMediaRow";
import { Navbar } from "../../components/Navbar";
import { movies } from "../../lib/data";

export default function MoviesPage() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <div className="page-heading">
          <p className="eyebrow">Movies</p>
          <h1>All Movies</h1>
        </div>
        <ManagedMediaRow eyebrow="Latest //" title="Translated Movie Library" items={movies} />
      </main>
      <Footer />
    </>
  );
}
