import Link from "next/link";
import { Portfolio } from "@/components/portfolio";
export const metadata = { title: "Portfolio-export" };
export default function Page() { return <div className="page-content"><Link className="breadcrumb" href="/mastery/">Mastery & naslag</Link><h1>Portfolio-export</h1><p className="lead">Controleer de inhoud vóór je een leesbaar dossier downloadt.</p><Portfolio/></div>; }
