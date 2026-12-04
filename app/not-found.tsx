import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page-content empty-panel">
      <h1>Deze pagina is er niet.</h1>
      <p>
        Misschien is de link verouderd, of is deze les nog niet beschikbaar.
      </p>
      <Link className="button button-primary" href="/">
        Terug naar Vandaag
      </Link>
    </div>
  );
}
