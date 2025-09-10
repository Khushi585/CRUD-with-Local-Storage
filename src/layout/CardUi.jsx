import { FaTrash } from "react-icons/fa"
import { FaPencil } from "react-icons/fa6"



const CardUi = ({ product, deleteProduct, updateProduct}) => {
    const { p_name, category, p_price } = product

    return (
        <div className="card border-0 shadow">
            <div className="card-body">
                <h3>Name: {p_name}</h3>
                <p>Category: {category}</p>
                <p>Price: {p_price}</p>
                <button onClick={deleteProduct} className="btn btn-warning">
                    <FaTrash />
                </button>
                <button onClick={updateProduct} className="btn btn-primary">
                    <FaPencil />
                </button>
            </div>
        </div>
    )
}

export default CardUi