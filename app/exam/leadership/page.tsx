import Link from "next/link";
import { ExamPanel } from "@/components/exam-panel";
export const metadata = { title: "Leadership-examen — doelen en afweging" };
export default function Page() {
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/leadership/">
        Leadership Academy
      </Link>
      <div className="page-intro">
        <h1>Onderbouw een keuze met grenzen.</h1>
        <p>
          Tien nieuwe kennisvragen en een onbekende fictieve case. Praktijk
          krijgt alleen onderbouwde zelfreview.
        </p>
      </div>
      <ExamPanel examId="leadership-final-exam" />
    </div>
  );
}
