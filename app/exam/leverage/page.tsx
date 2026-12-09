import Link from "next/link";
import { ExamPanel } from "@/components/exam-panel";
export const metadata = { title: "Leverage-examen — proces en herstel" };
export default function Page() {
  return (
    <div className="page-content lesson-page">
      <Link className="breadcrumb" href="/academies/leverage/">
        Leverage Academy
      </Link>
      <div className="page-intro">
        <h1>Een betrouwbaar proces onderbouwen.</h1>
        <p>
          Tien nieuwe kennisvragen en een onbekende oefencase. Vrije tekst
          krijgt uitsluitend zelfreview.
        </p>
      </div>
      <ExamPanel examId="leverage-final-exam" />
    </div>
  );
}
