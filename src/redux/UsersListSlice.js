import { createSlice } from "@reduxjs/toolkit";

const usersListSlice = createSlice({
  name: "usersList",
  initialState: { data: {} },
  reducers: {
    setUserList: (state, action) => {
      console.log("Setting users list in slice: ", action.payload);
      state.data = action.payload;
    },
  },
});

export const { setUserList } = usersListSlice.actions;
export default usersListSlice.reducer;
