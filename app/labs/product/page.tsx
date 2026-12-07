import Link from "next/link";
import { ProductLab } from "@/components/product-lab";
export const metadata = { title: "Product Lab — van aanname naar besluit" };
export default function Page() {
  return (
    <div className="page-content">
      <Link className="breadcrumb" href="/academies/emperor/">
        Emperor Academy
      </Link>
      <div className="page-intro">
        <h1>Eerst de aanname toetsen.</h1>
        <p>
          Probleem, risico, proefplan, prijsopties, retentie en een besluit voor
          één focusventure. Bewaar criteria vóór resultaten; laat tegenbewijs
          meetellen.
        </p>
      </div>
      <ProductLab />
    </div>
  );
}
