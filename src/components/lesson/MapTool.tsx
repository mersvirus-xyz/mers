import { CountryMap, MapNote } from "@/components/CountryMap";
export const MapTool = () => (
  <div className="w needs-js">
    <CountryMap />
    <p className="src"><MapNote /></p>
  </div>
);
