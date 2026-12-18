import { BackLink } from "@/components/buttons/back-link";

export default function NotFound() {
  return (
    <main id="main" className="wrap pt-40 pb-32">
      <p className="mono text-muted">404</p>
      <h1 className="display mt-4 text-[clamp(3rem,10vw,8rem)]">This page is not here.</h1>
      <p className="mt-6 max-w-[48ch] text-muted">
        The link may be old, or the address may have a typo. The portfolio home page lists
        everything.
      </p>
      <div className="mt-8">
        <BackLink href="/">Back to the portfolio</BackLink>
      </div>
    </main>
  );
}
