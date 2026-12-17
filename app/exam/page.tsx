import Link from "next/link";
import { ExamCenter } from "@/components/exam-center";
export const metadata = { title: "Exam Center" };
export default function Page() { return <div className="page-content"><Link className="breadcrumb" href="/mastery/">Mastery & naslag</Link><h1>Exam Center</h1><p className="lead">Kennisdrempel 80%; praktijk per criterium minstens 2/4 met onderbouwing. Beide blijven apart; retries blijven zichtbaar.</p><ExamCenter/></div>; }
