import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import CardUi from "../layout/CardUi";
import { ToastContainer } from "react-toastify";
import Swal from "sweetalert2";
import { Error, Success, Update } from "../layout/message";
// import "react-toastify/dist/ReactToastify.css";

const Curd = () => {
    // ---------------- 1. State & Hooks ----------------
    const [products, setProduct] = useState([]);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [id, setId] = useState(null);

    // ---------------- 2. Add / Update Product ----------------
    function addProduct(data) {
        if (id == null) {
            const newProduct = { id: uuidv4(), ...data };
            setProduct([...products, newProduct]);
            Success();
        } else {
            const existArr = [...products];
            const index = existArr.findIndex((product) => product.id === id);
            existArr[index] = { id, ...data }; // preserve id
            setProduct(existArr);
            setId(null);
            Update();
        }

        reset({
            category: "",
            p_name: "",
            p_price: "",
            p_desc: "",
            p_stock: "",
            p_brand: "",
            p_date: "",
            p_image: "",
        });
    }

    // ---------------- 3. Save / Load from LocalStorage ----------------
    useEffect(() => {
        if (products?.length > 0) {
            localStorage.setItem("productList", JSON.stringify(products));
        }
    }, [products]);

    useEffect(() => {
        const productList = JSON.parse(localStorage.getItem("productList"));
        if (productList?.length > 0) {
            setProduct(productList);
        }
    }, []);

    // ---------------- 4. Delete & Edit Functions ----------------
    function trash(id) {
        const filterData = products.filter((product) => product.id !== id);
        setProduct(filterData);
        Error();
    }

    function update(id) {
        setId(id);
        const singleProduct = products.find((product) => product.id === id);
        reset(singleProduct);
    }

    // ---------------- 5. Form with Validation ----------------
    return (
        <>
            <div className="col-lg-8 mx-auto my-4 p-5 shadow">
                <h1 className="text-center">Product Management Form</h1>
                <form onSubmit={handleSubmit(addProduct)}>
                    {/* Category */}
                    <div className="mt-3">
                        <label>Product Category:</label>
                        <select
                            defaultValue=""
                            className="form-select"
                            {...register("category", { required: "Please select category" })}
                        >
                            <option value="" disabled>--select--</option>
                            <option value="food">Food</option>
                            <option value="cloth">Cloth</option>
                            <option value="electronics">Electronics</option>
                            <option value="other">Other</option>
                        </select>
                        <p className="text-danger">{errors?.category?.message}</p>
                    </div>

                    {/* Product Name */}
                    <div className="mt-3">
                        <label>Product Name:</label>
                        <input
                            type="text"
                            {...register("p_name", {
                                required: "Please enter product name",
                                minLength: { value: 2, message: "Min 2 characters" },
                                maxLength: { value: 20, message: "Max 20 characters" },
                                pattern: { value: /^[A-Za-z ]+$/, message: "Only characters allowed" }
                            })}
                            className="form-control"
                            placeholder="Enter product name"
                        />
                        <p className="text-danger">{errors?.p_name?.message}</p>
                    </div>

                    {/* Product Price */}
                    <div className="mt-3">
                        <label>Product Price:</label>
                        <input
                            type="text"
                            {...register("p_price", {
                                required: "Please enter price",
                                pattern: { value: /^[0-9]+$/, message: "Only numbers allowed" }
                            })}
                            className="form-control"
                            placeholder="Enter price"
                        />
                        <p className="text-danger">{errors?.p_price?.message}</p>
                    </div>

                    {/* Product Description */}
                    <div className="mt-3">
                        <label>Description:</label>
                        <textarea
                            {...register("p_desc", { required: "Please enter description" })}
                            className="form-control"
                            placeholder="Enter description"
                        />
                        <p className="text-danger">{errors?.p_desc?.message}</p>
                    </div>

                    {/* Stock Quantity */}
                    <div className="mt-3">
                        <label>Stock Quantity:</label>
                        <input
                            type="number"
                            {...register("p_stock", {
                                required: "Please enter stock quantity",
                                min: { value: 1, message: "At least 1 item" }
                            })}
                            className="form-control"
                            placeholder="Enter stock"
                        />
                        <p className="text-danger">{errors?.p_stock?.message}</p>
                    </div>

                    {/* Brand Name */}
                    <div className="mt-3">
                        <label>Brand:</label>
                        <input
                            type="text"
                            {...register("p_brand", { required: "Please enter brand name" })}
                            className="form-control"
                            placeholder="Enter brand"
                        />
                        <p className="text-danger">{errors?.p_brand?.message}</p>
                    </div>

                    {/* Date */}
                    <div className="mt-3">
                        <label>Entry Date:</label>
                        <input
                            type="date"
                            {...register("p_date", { required: "Please select date" })}
                            className="form-control"
                        />
                        <p className="text-danger">{errors?.p_date?.message}</p>
                    </div>

                    {/* Image URL */}
                    <div className="mt-3">
                        <label>Image URL:</label>
                        <input
                            type="text"
                            {...register("p_image", { required: "Please enter image URL" })}
                            className="form-control"
                            placeholder="Enter image link"
                        />
                        <p className="text-danger">{errors?.p_image?.message}</p>
                    </div>

                    {/* Button */}
                    <div className="mt-4 text-center">
                        {id === null ? (
                            <button className="btn btn-danger">Submit</button>
                        ) : (
                            <button className="btn btn-primary">Update</button>
                        )}
                    </div>
                </form>
            </div>

            {/* ---------------- 6. Product Cards ---------------- */}
            <div className="container my-4">
                <div className="row g-4">
                    {products &&
                        products.map((product, index) => (
                            <div className="col-xl-3 col-lg-4 col-md-6" key={index}>
                                <CardUi
                                    product={product}
                                    deleteProduct={() => trash(product.id)}
                                    updateProduct={() => update(product.id)}
                                />
                            </div>
                        ))}
                </div>
            </div>

            <ToastContainer />
        </>
    );
};

export default Curd;
