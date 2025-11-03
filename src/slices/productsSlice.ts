import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Product {
    id: number
    imageUrl: string
    name: string
    count: number
    size: { width: number, height: number }
    weight: string
    comments: number[]
}

interface ProductsState {
    items: Product[]
    status: 'idle' | 'loading' | 'failed'
}

const initialState: ProductsState = {
    items: [],
    status: 'idle',
}

// Async thunk для завантаження продуктів
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async () => {
        const res = await fetch('http://localhost:3001/products')
        return res.json() as Promise<Product[]>
    }
)

// Async thunk для додавання продуктів
export const addProductAsync = createAsyncThunk(
    'products/addProductAsync',
    // async (product: Product) => {
    //     const res = await fetch('http://localhost:3001/products', {
    //         method: 'POST',
    //         headers: { 'Content-Type': 'application/json' },
    //         body: JSON.stringify(product),
    //     })
    //     return res.json() as Promise<Product>
    // }
    async (product: Omit<Product, 'id'>) => {
        const res = await fetch('http://localhost:3001/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
        });
        return res.json() as Promise<Product>; // сервер повертає продукт з id
    }
)

// Async thunk для видалення продуктів
export const deleteProductAsync = createAsyncThunk(
    'products/deleteProductAsync',
    async (id) => {
        await fetch(`http://localhost:3001/products/${id}`, {
            method: 'DELETE',
        })
        return id
    }
)

// Async thunk для оновлення продуктів
export const updateProductAsync = createAsyncThunk(
    'products/updateProductAsync',
    async (product: Product) => {
        const res = await fetch(`http://localhost:3001/products/${product.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
        });
        return res.json() as Promise<Product>
    }
)

export const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct(state, action: PayloadAction<Product>) {
            state.items.push(action.payload)
        },
        removeProduct(state, action: PayloadAction<number>) {
            state.items = state.items.filter(p => p.id !== action.payload)
        }
    },
    extraReducers: (builder) => {
        builder
            // fetchProducts
            .addCase(fetchProducts.pending, (state) => { state.status = 'loading' })
            .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
                state.status = 'idle'
                state.items = action.payload
            })
            .addCase(fetchProducts.rejected, (state) => { state.status = 'failed' })

            // addProductAsync
            .addCase(addProductAsync.pending, (state) => { state.status = 'loading' })
            .addCase(addProductAsync.fulfilled, (state, action: PayloadAction<Product>) => {
                state.status = 'idle'
                state.items.push(action.payload)
            })
            .addCase(addProductAsync.rejected, (state) => { state.status = 'failed' })

            // deleteProductAsync
            .addCase(deleteProductAsync.pending, (state) => { state.status = 'loading' })
            .addCase(deleteProductAsync.fulfilled, (state, action: PayloadAction<number>) => {
                state.status = 'idle'
                state.items = state.items.filter(p => p.id !== action.payload)
            })
            .addCase(deleteProductAsync.rejected, (state) => { state.status = 'failed' })

            // updateProductAsync
            .addCase(updateProductAsync.pending, (state) => { state.status = 'loading' })
            .addCase(updateProductAsync.fulfilled, (state, action: PayloadAction<Product>) => {
                state.status = 'idle'
                const index = state.items.findIndex(p => p.id === action.payload.id);
                if (index !== -1) state.items[index] = action.payload;
            })
            .addCase(updateProductAsync.rejected, (state) => { state.status = 'failed' })
    },
})

export const { addProduct, removeProduct } = productsSlice.actions
export default productsSlice.reducer