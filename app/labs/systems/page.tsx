import Link from "next/link";
import { SystemsWorkshop } from "@/components/systems-workshop";
export const metadata = { title: "Systemenwerkplaats — Leverage Academy" };
export default function Page() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <Link className="breadcrumb" href="/academies/leverage/">
          Leverage Academy
        </Link>
        <h1>Eerst begrijpen. Dan vereenvoudigen.</h1>
        <p>
          Proces, SOP, AI-afweging, evaluatieset, herstelplan en delegatie. Een
          beter systeem begint bij een gecontroleerde kleine stap.
        </p>
      </div>
      <SystemsWorkshop />
    </div>
  );
}
