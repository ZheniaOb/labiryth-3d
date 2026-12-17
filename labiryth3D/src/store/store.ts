import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { recordsReducer } from "./recordsSlice";
import { saveRecords, loadRecords } from "./persist";

export const store = configureStore({
  reducer: { records: recordsReducer },
  preloadedState: { records: loadRecords() },
});

store.subscribe(() => {
  saveRecords(store.getState().records);
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<RootState>();

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
