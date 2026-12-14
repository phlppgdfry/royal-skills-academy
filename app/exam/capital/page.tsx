import Link from "next/link";
import { ExamPanel } from "@/components/exam-panel";
export const metadata = { title: "Capital-examen — allocatie en kasruimte" };
export default function Page() {
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/capital/">
        Capital Academy
      </Link>
      <div className="page-intro">
        <h1>Verdedig een allocatie met grenzen.</h1>
        <p>
          Tien nieuwe kennisvragen en een fictieve case met investeren,
          reserveren en uitstellen. Alleen onderbouwde zelfreview voor praktijk.
        </p>
      </div>
      <ExamPanel examId="capital-final-exam" />
    </div>
  );
}
