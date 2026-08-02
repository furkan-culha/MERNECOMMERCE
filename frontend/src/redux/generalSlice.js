import { createSlice } from "@reduxjs/toolkit";

const initialState = {
   keyword:"",
   openModal:false
};

export const generalSlice = createSlice({
  name: "general",
  initialState,
  reducers: { 
    getkeyword: (state, action) => {
    state.keyword = action.payload
  },
  openModalFunc: (state) => {
    state.openModal = !state.openModal
  }
}
});

 export const {getkeyword,openModalFunc} = generalSlice.actions;


export default generalSlice.reducer;