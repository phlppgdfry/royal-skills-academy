import Link from "next/link";
import { MarketingLab } from "@/components/marketing-lab";
export const metadata = { title: "Marketing Lab — van hypothese naar besluit" };
export default function Page() {
  return (
    <div className="page-content">
      <Link className="breadcrumb" href="/academies/king/">
        King Academy
      </Link>
      <div className="page-intro">
        <h1>Een boodschap toetsen.</h1>
        <p>
          Positionering, drie boodschappen, kanaalkeuze en een experimentplan
          voor één focusventure. Lokaal bewaren, zelf beoordelen en als backup
          exporteren.
        </p>
      </div>
      <MarketingLab />
    </div>
  );
}
