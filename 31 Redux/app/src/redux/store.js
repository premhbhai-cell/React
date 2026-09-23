import { createStore } from "redux";
import productReducer from "./reducer/productReducer";

console.log("PRODUCT REDUCER =", productReducer);

const store = createStore(productReducer);

export default store;