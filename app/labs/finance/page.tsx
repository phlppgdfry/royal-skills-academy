import Link from "next/link";
import { FinanceLab } from "@/components/finance-lab";
export const metadata = { title: "Finance Lab — geldstromen en aannames" };
export default function Page() {
  return (
    <div className="page-content">
      <Link className="breadcrumb" href="/academies/financial/">
        Financial Academy
      </Link>
      <div className="page-intro">
        <h1>Winst is nog geen kas.</h1>
        <p>
          Bijdrage, marges, break-even, runway, acquisitie en een
          dertienwekenplan. Definities en perioden blijven zichtbaar; onbekend
          is geen nul.
        </p>
      </div>
      <FinanceLab />
    </div>
  );
}
