import { useEffect, useState } from "react";
import VehicleList from "./components/VehicleList";
import RentVehicle from "./components/RentVehicle";

function App() {
  const [vehicles, setVehicles] = useState([
    {
      id: 1,
      name: "Honda Civic",
      image: "/path/to/civic",
      status: "available",
      price: 20,
    },
    {
      id: 2,
      name: "Toyota Corolla",
      image: "/path/to/corolla",
      status: "available",
      price: 25,
    },
    {
      id: 3,
      name: "Tesla Model 3",
      image: "/path/to/tesla",
      status: "available",
      price: 50,
    },
  ]);

  const [rentedVehicles, setRentedVehicles] = useState([]);
  const [budget, setBudget] = useState(500);

  return (
    <div className="app">
      <VehicleList
        vehicles={vehicles}
        setRentedVehicles={setRentedVehicles}
        rentedVehicles={rentedVehicles}
        budget={budget}
        setBudget={setBudget}
      ></VehicleList>

      <RentVehicle rentedVehicles={rentedVehicles} setRentedVehicles={setRentedVehicles}></RentVehicle>
      
    </div>
  );
}

export default App;
