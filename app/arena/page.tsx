import Link from "next/link";
import { Arena } from "@/components/arena";
export const metadata = { title: "Business Arena" };
export default function Page() { return <div className="page-content"><Link className="breadcrumb" href="/mastery/">Mastery & naslag</Link><h1>Business Arena</h1><p className="lead">Drie beslisronden, beperkte informatie en een nabespreking.</p><Arena/></div>; }
