import { VentureOverview } from "@/components/venture-overview";
export const metadata = { title: "Gekoppeld venturewerk en weekbrief" };
export default function Page() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>Verbind leren met je keuzes.</h1>
        <p>Gekoppelde oefeningen, werkbladen, bewijs en je eigen weekbrief.</p>
      </div>
      <VentureOverview />
    </div>
  );
}
