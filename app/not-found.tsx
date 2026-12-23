import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid min-h-[100svh] place-content-center justify-items-center gap-5 text-center">
      <h1 className="h-section grad-pink">Nothing here.</h1>
      <p className="text-muted">This page doesn&apos;t exist, or it has moved.</p>
      <Link href="/" className="btn btn-main">Back home</Link>
    </main>
  );
}
