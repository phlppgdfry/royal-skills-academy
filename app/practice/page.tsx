import { PracticeLibrary } from "@/components/practice-library";
export const metadata = { title: "Oefenbibliotheek" };
export default function Page() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>Oefen je afweging.</h1>
        <p>
          Veertien fictieve cases. Bereid je eigen reactie voor, kies een pad en
          onderbouw wat je leert.
        </p>
      </div>
      <PracticeLibrary />
    </div>
  );
}
