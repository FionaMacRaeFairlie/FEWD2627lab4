import { useState } from "react";
import { items } from "../data/data.js";
import DisplayFood from "./DisplayFood.jsx";
import OrderContext from "./OrderContext";
import OrderSummary from "./OrderSummary.jsx";

export default function FoodOrders() {
  const [selectedItems, setSelectedItems] = useState([]);

  const setOrderState = (e, selectedItem) => {
    let newState = [...selectedItems, selectedItem];
    setSelectedItems(newState);
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-4">
          <DisplayFood items={items} handleOrder={setOrderState} />
        </div>
        <OrderContext.Provider value={[selectedItems, setSelectedItems]}>
          <div className="col-4">
            <OrderSummary />
          </div>
        </OrderContext.Provider>
      </div>
    </div>
  );
}
