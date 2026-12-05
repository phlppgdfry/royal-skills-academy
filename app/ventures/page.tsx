import { VentureWorkspace } from "@/components/venture-workspace";
export const metadata = { title: "Venturelogboek" };
export default function VenturesPage() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>
          Breng het naar
          <br />
          je eigen onderneming.
        </h1>
        <p>
          Eén focus, concrete observaties en een beargumenteerde volgende stap.
        </p>
      </div>
      <VentureWorkspace />
    </div>
  );
}
