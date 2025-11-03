import {useEffect, useState} from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import {addProductAsync, updateProductAsync} from '../slices/productsSlice'
import type { Product } from '../slices/productsSlice';

interface ProductModalProps {
    onClose: () => void
    productToEdit?: Product
}

const ProductModal = ({ onClose, productToEdit }: ProductModalProps) => {
    const dispatch = useDispatch<AppDispatch>()
    const [name, setName] = useState('')
    const [count, setCount] = useState<number>(1)
    const [imageUrl, setImageUrl] = useState('')
    const [width, setWidth] = useState<number>(100)
    const [height, setHeight] = useState<number>(100)
    const [weight, setWeight] = useState('')
    const [error, setError] = useState('')

    const fields = [
        { label: 'Name', value: name, setValue: setName, type: 'text' },
        { label: 'Count', value: count, setValue: setCount, type: 'number' },
        { label: 'Image URL', value: imageUrl, setValue: setImageUrl, type: 'text' },
        { label: 'Width', value: width, setValue: setWidth, type: 'number' },
        { label: 'Height', value: height, setValue: setHeight, type: 'number' },
        { label: 'Weight', value: weight, setValue: setWeight, type: 'text' },
    ]

    const handleAdd = () => {
        if (!name || !imageUrl || !weight) {
            setError('Please fill in all fields')
            return
        }
        if(count <= 0){
            setError('Count shoulde be > 0.')
            return
        }

        const newProduct = {
            name,
            count,
            imageUrl,
            size: { width, height },
            weight,
            comments: []
        }

        if(productToEdit) {
            dispatch(updateProductAsync({...newProduct, id: productToEdit.id})) // оновлення існуючого продукту
        } else {
            dispatch(addProductAsync(newProduct)) // додавання нового
        }

        onClose()
    }

    // Ініціалізація полів якщо в нас модал відкритий для редагування
    useEffect(() => {
        if (productToEdit) {
            setName(productToEdit.name)
            setCount(productToEdit.count)
            setImageUrl(productToEdit.imageUrl)
            setWidth(productToEdit.size.width)
            setHeight(productToEdit.size.height)
            setWeight(productToEdit.weight)
        }
    }, [productToEdit])

    return (
        <div className="fixed inset-0 bg-gray-300 bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded shadow-lg w-96">
                <h2 className="text-xl font-semibold mb-4">Add Product</h2>

                {error && <p className="text-red-500 mb-2">{error}</p>}

                {fields.map((field) => (
                    <label key={field.label} className="block mb-2">
                        {field.label}
                        <input
                            className="border p-2 w-full"
                            type={field.type}
                            placeholder={field.label}
                            value={field.value}
                            onChange={e => {
                                const val = field.type === 'number' ? Number(e.target.value) : e.target.value
                                field.setValue(val)
                            }}
                        />
                    </label>
                ))}
                <div className="flex justify-end gap-2">
                    <button className="px-4 py-2 bg-gray-300 rounded cursor-pointer" onClick={onClose}>Cancel</button>
                    <button className="px-4 py-2 bg-green-500 text-white rounded cursor-pointer" onClick={handleAdd}>Confirm</button>
                </div>
            </div>
        </div>
    )
}

export default ProductModal
