import { createSlice } from "@reduxjs/toolkit";

const filterInitialState = false;

const filterSlice = createSlice({
	name: "filter",
	initialState: filterInitialState,
	reducers: {
		toggleFilter: (state, action) => !state
	}
});

export const { toggleFilter } = filterSlice.actions;
export const filterReducer = filterSlice.reducer;
