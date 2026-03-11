// store.js
const { configureStore, createSlice } = require('@reduxjs/toolkit');

// Initial state
const initialState = {
    users: [],
    loggedInUser: null,
};

// Create a slice
const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addUser: (state, action) => {
            state.users.push(action.payload);
        },
        setLoggedInUser: (state, action) => {
            state.loggedInUser = action.payload;
        },
        updateUser: (state, action) => {
            const { index, user } = action.payload;
            if (index >= 0 && index < state.users.length) {
                state.users[index] = user;
            }
        },
        deleteUser: (state, action) => {
            const index = action.payload;
            if (index >= 0 && index < state.users.length) {
                state.users.splice(index, 1);
            }
        },
    },
});

// Export actions
const { addUser, setLoggedInUser, updateUser, deleteUser } = userSlice.actions;

// Configure store
const store = configureStore({
    reducer: userSlice.reducer,
});

module.exports = {
    store,
    addUser,
    setLoggedInUser,
    updateUser,
    deleteUser,
};
