import { configureStore } from "@reduxjs/toolkit";
import flightReducer from "./slice/flight-slice";
import detailReducer from "./slice/detail-slice";

const store = configureStore({ reducer: { flightReducer, detailReducer } });

export default store;
