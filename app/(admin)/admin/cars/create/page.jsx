import React from "react";
import AddCarForm from "../_components/addCarForm";

export const metaData = {
  title: "Add new Car | Vehiql Admin",
  description: "Add a new Car to marketplace",
};

const AddCarPage = () => {
  return (
    <div className="p-6">
      <div className="text-2xl font-bold mb-6">Add new Car</div>

      <AddCarForm />
    </div>
  );
};

export default AddCarPage;
