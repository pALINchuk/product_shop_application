import ProductList from "./ProductList"

const ProductShop = () => {
    // const products = useSelector((state: RootState) => state.products.items)
    // const comments = useSelector((state: RootState) => state.comments.items)

    return(
        <div className="w-full py-7">
            <div className="max-w-6xl m-auto">
                <h1 className="text-3xl font-semibold text-center mb-8">
                    Product Shop
                </h1>

                <ProductList/>
            </div>
        </div>
    )
}

export default ProductShop