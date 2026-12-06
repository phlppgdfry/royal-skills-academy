import Link from "next/link";
import { ExamPanel } from "@/components/exam-panel";
export const metadata = { title: "King-examen — kennis en praktijk" };
export default function Exam() {
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/king/">
        King Academy
      </Link>
      <div className="page-intro">
        <h1>Een marketingkeuze onderbouwen.</h1>
        <p>
          Tien nieuwe kennisvragen en een nieuwe fictieve case. Doelgroep,
          belofte, bewijs, kanaal en meting krijgen expliciete zelfreview.
        </p>
      </div>
      <ExamPanel examId="king-final-exam" />
    </div>
  );
}
