function Vehicle({vehicles, budget, setBudget, rentedVehicles, setRentedVehicles}) {
  const handleClick = () => {
    if (budget >= vehicles.price) {
      setBudget(budget - vehicles.price);
      setRentedVehicles([...rentedVehicles, vehicles]);
      alert("Thue xe thanh cong");
      console.log(budget);
    } else {
      alert("Ban ko du tien thue xe!");
    }
  };
  return (
    <div className="vehicle">
      <p>Tên xe: {vehicles.name}</p>
      <p>Hình ảnh: {vehicles.image}</p>
      <p>Trạng thái: {vehicles.status}</p>
      <p>Giá: {vehicles.price}</p>
      <button onClick={handleClick}>Thuê xe</button>
    </div>
  );
}

export default Vehicle;
