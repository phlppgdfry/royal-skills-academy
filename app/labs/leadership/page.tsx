import { LeadershipLab } from "@/components/leadership-lab";
import Link from "next/link";
export const metadata = { title: "Besliswerkplaats — Strategic Leadership" };
export default function Page() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <Link className="breadcrumb" href="/academies/leadership/">
          Leadership Academy
        </Link>
        <h1>Leg je afweging vast. Leer van de uitkomst.</h1>
        <p>
          Besluiten, kwartaaldoelen, rollen en een premortem. Goed redeneren en
          een gunstige uitkomst zijn verschillende signalen.
        </p>
      </div>
      <LeadershipLab />
    </div>
  );
}
