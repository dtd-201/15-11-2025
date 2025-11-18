import Vehicle from "./Vehicle";

function VehicleList({
  vehicles,
  budget,
  setBudget,
  rentedVehicles,
  setRentedVehicles,
}) {
  return (
    <div className="listVehicle">
      {vehicles.map((vehicles) => {
        return (
          <Vehicle
            key={vehicles.id}
            vehicles={vehicles}
            budget={budget}
            setBudget={setBudget}
            rentedVehicles={rentedVehicles}
            setRentedVehicles={setRentedVehicles}
          ></Vehicle>
        );
      })}
    </div>
  );
}

export default VehicleList;
