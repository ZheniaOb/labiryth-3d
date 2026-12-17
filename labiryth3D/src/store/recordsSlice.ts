import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type RecordsState = { best: Partial<Record<string, number>> };

export type FinishPayload = { levelName: string; time: number };

const initialState: RecordsState = { best: {} };

const recordsSlice = createSlice({
  name: "records",
  initialState,
  reducers: {
    levelFinished(state, action: PayloadAction<FinishPayload>) {
      const { levelName, time } = action.payload;
      const old = state.best[levelName];
      
      if (old === undefined || time < old) {
        state.best[levelName] = time;
      }
    },
  },
});

export const { levelFinished } = recordsSlice.actions;

export const recordsReducer = recordsSlice.reducer;
