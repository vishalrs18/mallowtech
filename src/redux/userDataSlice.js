import { createSlice } from "@reduxjs/toolkit";
import { getLocalStorage } from "../utils/helpers";

const { token = null, email = null, username = null } = getLocalStorage("user") ?? {};

const userDataSlice = createSlice({
  name: "userData",
  initialState: {
    email: email,
    token: token,
    username: username,
    isLoggedIn: token && email ? true : false,
  },
  reducers: {
    setUserData: (state, action) => {
      state.email = action.payload.email;
      state.token = action.payload.token;
      state.username = action.payload.username;
      state.isLoggedIn = action.payload.token && action.payload.email ? true : false;
    },
    clearUserData: (state) => {
      state.email = null;
      state.token = null;
      state.username = null;
      state.isLoggedIn = false;
    },
  },
});

export const { setUserData, clearUserData } = userDataSlice.actions;
export default userDataSlice.reducer;
