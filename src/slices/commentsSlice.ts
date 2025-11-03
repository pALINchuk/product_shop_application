import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Comment {
    id: number
    productId: number
    description: string
    date: string
}

interface CommentsState {
    items: Comment[]
    status: 'idle' | 'loading' | 'failed'
}

const initialState: CommentsState = {
    items: [],
    status: 'idle',
}

export const fetchComments = createAsyncThunk(
    'comments/fetchComments',
    async () => {
        const res = await fetch('http://localhost:3001/comments')
        return res.json() as Promise<Comment[]>
    }
)

export const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchComments.pending, (state) => { state.status = 'loading' })
            .addCase(fetchComments.fulfilled, (state, action: PayloadAction<Comment[]>) => {
                state.status = 'idle'
                state.items = action.payload
            })
            .addCase(fetchComments.rejected, (state) => { state.status = 'failed' })
    },
})

export default commentsSlice.reducer
