import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    todoItems: []
}

const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        addTask: (state, action) => {
            state.todoItems.push({
                id: Date.now().toString(),
                title: action.payload.title,
                description: action.payload.description,
                status: 'LIST',
                createdAt: new Date().toISOString(),
            });
        },
        updateTask: (state, action) => {
            const index = state.todoItems.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.todoItems[index] = { ...state.todoItems[index], ...action.payload };
            }
        },
        deleteTask: (state, action) => {
            state.todoItems = state.todoItems.filter(item => item.id !== action.payload);
        },
        changeStatus: (state, action) => {
            const item = state.todoItems.find(item => item.id === action.payload.id);
            if (item) {
                item.status = action.payload.status;
            }
        }
    }
});

export const { addTask, updateTask, deleteTask, changeStatus } = taskSlice.actions;
export default taskSlice.reducer;