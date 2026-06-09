import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>YouCam Music is an original streaming demo with an administrator-managed song library.</p>
      <nav aria-label="Footer navigation">
        <Link href="/">About</Link>
        <Link href="/">Terms</Link>
        <Link href="/">Privacy</Link>
        <Link href="/">Faqs</Link>
      </nav>
    </footer>
  );
}
