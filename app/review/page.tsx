import { ReviewPanel } from "@/components/review-panel";
export const metadata = { title: "Herhalen" };
export default function ReviewPage() {
  return (
    <div className="page-content lesson-page">
      <div className="page-intro">
        <h1>
          Even ophalen.
          <br />
          Langer onthouden.
        </h1>
        <p>Een korte terugblik op de concepten die je al hebt bestudeerd.</p>
      </div>
      <ReviewPanel />
    </div>
  );
}
