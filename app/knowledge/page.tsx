import Link from "next/link";
import { KnowledgeVault } from "@/components/knowledge-vault";
export const metadata = { title: "Knowledge Vault" };
export default function Page() { return <div className="page-content"><Link className="breadcrumb" href="/mastery/">Mastery & naslag</Link><h1>Knowledge Vault</h1><p className="lead">Vijf bruikbare begrippen per academy, met toepassing, beperking en eigen voorbeeld.</p><KnowledgeVault/></div>; }
