import { Footer } from "../../../components/Footer";
import { Navbar } from "../../../components/Navbar";
import { WatchClient } from "../../../components/WatchClient";
import { getMediaById } from "../../../lib/data";

type WatchPageProps = {
  params: {
    id: string;
  };
};

export default function WatchPage({ params }: WatchPageProps) {
  const media = getMediaById(params.id) ?? null;

  return (
    <>
      <Navbar />
      <WatchClient id={params.id} media={media} />
      <Footer />
    </>
  );
}
