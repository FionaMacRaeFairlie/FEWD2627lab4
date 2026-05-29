import { items } from "../data/data.js";
import "leaflet/dist/leaflet.css";
import Map from "./Map.jsx";
import FilterableMenuTable from "./FilterableMenuTable.jsx";

export default function Home() {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-8">
          <h1>Where we are ...</h1>
          <Map />
        </div>
        <div className="col-4">
          <h1 style={{ margin: "10px" }}>Menu</h1>
          <FilterableMenuTable items={items} />
        </div>
      </div>
    </div>
  );
}
