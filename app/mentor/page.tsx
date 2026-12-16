import { GuidedReflection } from "@/components/guided-reflection";
export const metadata = { title: "Begeleide reflectie" };
export default function Page() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>Van observatie naar leeractie.</h1>
        <p>Doel, bewijs en onzekerheid eerst. Jij kiest de volgende stap.</p>
      </div>
      <GuidedReflection />
    </div>
  );
}
