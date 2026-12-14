import Link from "next/link";
import { CapitalLab } from "@/components/capital-lab";
export const metadata = { title: "Allocatiewerkplaats — Capital Academy" };
export default function Page() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <Link className="breadcrumb" href="/academies/capital/">
          Capital Academy
        </Link>
        <h1>Vergelijk kansen. Bewaak je ruimte.</h1>
        <p>
          Kasstromen, tijd, scenario’s en bewijs. Een positieve rekensom
          vervangt geen oordeel over verliescapaciteit en uitvoering.
        </p>
      </div>
      <CapitalLab />
    </div>
  );
}
