function RentVehicle({ rentedVehicles, setRentedVehicles }) {
  if (rentedVehicles.length === 0) {
    return <p>Bạn chưa thuê xe nào!</p>;
  }
  return (
    <div className="rentVehicle">
      <h2>Danh sách xe đã thuê</h2>
      {rentedVehicles.map((vehicles) => {
        return (
          <div key={vehicles.id}>
            <p>Tên xe: {vehicles.name}</p>
            <p>Giá: {vehicles.price}$</p>
            <p>Trạng thái: {vehicles.status}</p>
          </div>
        );
      })}
    </div>
  );
}

export default RentVehicle;
