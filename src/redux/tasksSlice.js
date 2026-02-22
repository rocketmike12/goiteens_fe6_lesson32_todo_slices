import { createSlice } from "@reduxjs/toolkit";

import { nanoid } from "nanoid";

const tasksInitialState = JSON.parse(localStorage.getItem("tasks")) || [];

const tasksSlice = createSlice({
	name: "tasks",
	initialState: tasksInitialState,
	reducers: {
		addTask: {
			reducer(state, action) {
				state.push(action.payload);

				localStorage.setItem("tasks", JSON.stringify(state));
			},
			prepare(text) {
				return {
					payload: {
						text: text,
						id: nanoid(),
						completed: false
					}
				};
			}
		},
		deleteTask(state, action) {
			const index = state.findIndex((task) => task.id === action.payload);
			state.splice(index, 1);

			localStorage.setItem("tasks", JSON.stringify(state));
		},
		toggleCompleted(state, action) {
			for (const task of state) {
				if (task.id === action.payload) {
					task.completed = !task.completed;
					break;
				}
			}

			localStorage.setItem("tasks", JSON.stringify(state));
		}
	}
});

export const { addTask, deleteTask, toggleCompleted } = tasksSlice.actions;
export const tasksReducer = tasksSlice.reducer;
