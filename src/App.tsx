import { useEffect } from "react"
import ProductShop from "./components/ProductShop"
// import './App.css'
import { useDispatch } from 'react-redux'
import { fetchProducts } from './slices/productsSlice'
import { fetchComments,  } from './slices/commentsSlice'
import type { AppDispatch } from './store/store'

// interface Comment {
//     id: number
//     productId: number
//     description: string
//     date: string
// }
//
// interface Product {
//     id: number
//     imageUrl: string
//     name: string
//     count: number
//     size: { width: number, height: number }
//     weight: string
//     comments: number[]
// }

function App() {
    const dispatch = useDispatch<AppDispatch>()

    useEffect(() => {
        dispatch(fetchProducts())
        dispatch(fetchComments())
    }, [dispatch])

  return (
    <>
      <div className="">
          <ProductShop />
      </div>
    </>
  )
}

export default App
