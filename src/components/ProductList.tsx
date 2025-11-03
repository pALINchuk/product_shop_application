import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import ProductItem from "./ProductItem"
import ProductModal from './ProductModal'
import {useState} from "react";

const ProductList = () => {
    // const products = useSelector((state: RootState) => state.products.items)
    // const comments = useSelector((state: RootState) => state.comments.items)
    const { products } = useSelector((state: RootState) => ({
        products: state.products.items,
        comments: state.comments.items
    }))
    const [isModalOpen, setIsModalOpen] = useState(false)


    return(
        <div className="w-full py-7">
            <div className="flex justify-center mb-6">
                <button
                    className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-500 cursor-pointer"
                    onClick={() => setIsModalOpen(true)}
                >
                    Add Product
                </button>
            </div>

            {isModalOpen && <ProductModal onClose={() => setIsModalOpen(false)} />}

            <div className="max-w-6xl m-auto flex flex-wrap gap-4 justify-center items-stretch">
                {products.map(p => (
                    <ProductItem key={p.id} product={p} />
                ))}
            </div>
        </div>
    )
}

export default ProductList