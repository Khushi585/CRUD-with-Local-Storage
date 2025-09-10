import { useForm } from "react-hook-form";
import "bootstrap/dist/css/bootstrap.min.css";
import Crud from "./localStorage/Crud";

const App = () => {
  // const { register, handleSubmit, reset } = useForm();

  // function addProduct(data) {
  //   console.log(data);
  //   alert("Product Added Successfully ✅");
  //   reset();
  // }

 

  return (
    // <div className="container-fluid d-flex justify-content-center align-items-center min-vh-100">
    //   <div className="p-5 border rounded" style={{ width: "500px" }}>
    //     <h3 className="text-center mb-4">Add Product</h3>

    //     <form onSubmit={handleSubmit(addProduct)}>
    //       {/* Category */}
    //       <div className="mb-3">
    //         <label className="form-label">Category</label>
    //         <select className="form-select" {...register("category")}>
    //           <option value="">-- Select Category --</option>
    //           <option value="Food">Food</option>
    //           <option value="Cloth">Cloth</option>
    //           <option value="Other">Other</option>
    //         </select>
    //       </div>

    //       {/* Product Name */}
    //       <div className="mb-3">
    //         <label className="form-label">Product Name</label>
    //         <input
    //           type="text"
    //           className="form-control"
    //           placeholder="Enter Product Name"
    //           {...register("p_name")}
    //         />
    //       </div>

    //       {/* Product Price */}
    //       <div className="mb-3">
    //         <label className="form-label">Product Price (₹)</label>
    //         <input
    //           type="number"
    //           className="form-control"
    //           placeholder="Enter Product Price"
    //           {...register("p_price")}
    //         />
    //       </div>

    //       {/* Submit Button */}
    //       <button type="submit" className="btn btn-dark w-100">
    //         Submit
    //       </button>
    //     </form>
    //   </div>
    // </div>

      
      <Crud />
   
  );
};

export default App;
