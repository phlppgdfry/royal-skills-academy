import Link from "next/link";
import { ExamPanel } from "@/components/exam-panel";
export const metadata = { title: "Emperor-examen — kennis en praktijk" };
export default function Exam() {
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/emperor/">
        Emperor Academy
      </Link>
      <div className="page-intro">
        <h1>Een productbesluit onderbouwen.</h1>
        <p>
          Tien nieuwe kennisvragen en een onbekende fictieve validatiecase.
          Probleem, bewijs, alternatief, experiment en beslisregel krijgen
          afzonderlijke zelfreview.
        </p>
      </div>
      <ExamPanel examId="emperor-final-exam" />
    </div>
  );
}
