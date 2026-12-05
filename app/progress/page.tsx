import { ProgressDashboard } from "@/components/progress-dashboard";
export const metadata = { title: "Voortgang en skill tree" };
export default function ProgressPage() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>
          Zie wat je leert.
          <br />
          Bewaar wat je toepast.
        </h1>
        <p>
          Beschikbare inhoud en jouw werkelijke leeracties, zonder
          schijnprecisie.
        </p>
      </div>
      <ProgressDashboard />
    </div>
  );
}
