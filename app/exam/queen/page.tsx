import Link from "next/link";
import { ExamPanel } from "@/components/exam-panel";
export const metadata = { title: "Queen-examen — kennis en praktijk" };
export default function Exam() {
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/queen/">
        Queen Academy
      </Link>
      <div className="page-intro">
        <h1>Een besluit onderbouwen.</h1>
        <p>
          Tien nieuwe kennisvragen en één nieuwe fictieve case. Kennis en
          praktijk blijven afzonderlijk zichtbaar.
        </p>
      </div>
      <ExamPanel />
    </div>
  );
}
