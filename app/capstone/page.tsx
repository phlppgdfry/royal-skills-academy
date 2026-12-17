import Link from "next/link";
import { Capstone } from "@/components/capstone";
export const metadata = { title: "Je capstonedossier" };
export default function Page() { return <div className="page-content"><Link className="breadcrumb" href="/mastery/">Mastery & naslag</Link><h1>Je capstonedossier</h1><p className="lead">Van voorstel en baseline naar een onderbouwde verdediging, weken 49–52.</p><Capstone/></div>; }
