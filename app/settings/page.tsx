import { SettingsPanel } from "@/components/settings-panel";
export const metadata = { title: "Instellingen en backup" };
export default function SettingsPage() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>
          Jouw voortgang.
          <br />
          Onder jouw controle.
        </h1>
        <p>
          Maak een backup, zet je gegevens terug en weet waar ze worden bewaard.
        </p>
      </div>
      <SettingsPanel />
    </div>
  );
}
