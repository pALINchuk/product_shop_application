import type { Product } from '../slices/productsSlice';
import { useSelector, useDispatch } from 'react-redux';
import type {AppDispatch, RootState} from '../store/store';
import {useState} from "react";
import {deleteProductAsync} from "../slices/productsSlice";
import ProductModal from "./ProductModal";

interface Props {
    product: Product;
}

const ProductItem = ({product}: Props) => {
    const dispatch = useDispatch<AppDispatch>()
    const allComments = useSelector((state: RootState) => state.comments.items)
    const productComments = allComments.filter(c => c.productId === Number(product.id))
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false);

    const handleDelete = () => {
        dispatch(deleteProductAsync(product.id))
        setShowDeleteModal(false)
    }

    return(
        <div className="border p-5 rounded-3xl mb-4 flex flex-col gap-1 w-[210px] justify-around">
            <img src={product.imageUrl} alt={product.name} className="w-32 h-32 object-cover mb-2 self-center" />
            <h2 className="text-xl font-bold">{product.name}</h2>
            <p>Count: {product.count}</p>
            <p>Weight: {product.weight}</p>
            <div>
                Comments:
                {
                    productComments.length > 0 ? (
                        <ul>
                            {productComments.map(c => (
                                <li key={c.id}>{c.description}</li>
                            ))}
                        </ul>
                    ) : (
                        <span> - </span>
                    )
                }
            </div>

            <button
                className="mt-2 px-3 py-1 bg-cyan-500 hover:bg-cyan-300 cursor-pointer text-white rounded"
                onClick={() => setShowEditModal(true)}
            >
                Edit
            </button>
            {showEditModal && (
                <ProductModal
                    onClose={() => setShowEditModal(false)}
                    productToEdit={product}
                />
            )}

            <button
                className="mt-2 px-3 py-1 bg-red-500 hover:bg-red-300 cursor-pointer text-white rounded"
                onClick={() => setShowDeleteModal(true)}
            >
                Delete
            </button>

            {showDeleteModal && (
                <div className="fixed inset-0 bg-gray-300 bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded shadow-lg w-80">
                        <p className="mb-4">Are you sure you want to delete {product.name}?</p>
                        <div className="flex justify-end gap-2">
                            <button
                                className="px-4 py-2 bg-gray-300 cursor-pointer rounded"
                                onClick={() => setShowDeleteModal(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="px-4 py-2 bg-red-700 text-white cursor-pointer rounded"
                                onClick={handleDelete}
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default ProductItem