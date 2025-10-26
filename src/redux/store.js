import { configureStore } from "@reduxjs/toolkit";
import userDataSliceReducer from "./userDataSlice";
import usersListSlice from "./UsersListSlice";

export const store = configureStore({
  reducer: {
    userData: userDataSliceReducer,
    usersList: usersListSlice,
  },
});
