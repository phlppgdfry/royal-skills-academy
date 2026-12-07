import Link from "next/link";
import { ExamPanel } from "@/components/exam-panel";
export const metadata = { title: "Financial-examen — winst en liquiditeit" };
export default function Page() {
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/financial/">
        Financial Academy
      </Link>
      <div className="page-intro">
        <h1>Een financieel besluit onderbouwen.</h1>
        <p>
          Tien nieuwe kennisvragen en een fictieve case waarin winst en
          beschikbaar geld uiteenlopen. Formule, eenheid, input, onzekerheid en
          besluit krijgen zelfreview.
        </p>
      </div>
      <ExamPanel examId="financial-final-exam" />
    </div>
  );
}
