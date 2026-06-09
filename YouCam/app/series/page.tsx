import { Footer } from "../../components/Footer";
import { MediaRow } from "../../components/MediaRow";
import { Navbar } from "../../components/Navbar";
import { series } from "../../lib/data";

export default function SeriesPage() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <div className="page-heading">
          <p className="eyebrow">Series</p>
          <h1>All Series</h1>
        </div>
        <MediaRow eyebrow="Episodes //" title="Fresh Translated Episodes" items={series} />
      </main>
      <Footer />
    </>
  );
}
