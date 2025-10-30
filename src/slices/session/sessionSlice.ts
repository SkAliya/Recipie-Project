import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface Session {
  activeRecipeId: string | null;
  currentStepIndex: number;
  isRunning: boolean;
  stepRemainingSec: number;
  overallRemainingSec: number;
  lastTickTs?: number;
}

const initialState: Session = {
  activeRecipeId: null,
  currentStepIndex: 0,
  isRunning: false,
  stepRemainingSec: 0,
  overallRemainingSec: 0,
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    startSession: (state, action: PayloadAction<{ recipeId: string; totalDuration: number; firstStepDuration: number }>) => {
      state.activeRecipeId = action.payload.recipeId;
      state.currentStepIndex = 0;
      state.isRunning = true;
      state.stepRemainingSec = action.payload.firstStepDuration * 60;
      state.overallRemainingSec = action.payload.totalDuration * 60;
      state.lastTickTs = Date.now();
    },
    pauseSession: (state) => {
      state.isRunning = false;
    },
    resumeSession: (state) => {
      state.isRunning = true;
      state.lastTickTs = Date.now();
    },
    stopSession: (state) => {
      state.activeRecipeId = null;
      state.isRunning = false;
    },
    tick: (state) => {
      if (!state.isRunning) return;
      const now = Date.now();
      const delta = Math.floor((now - (state.lastTickTs ?? now)) / 1000);
      if (delta > 0) {
        state.lastTickTs = now;
        state.stepRemainingSec = Math.max(0, state.stepRemainingSec - delta);
        state.overallRemainingSec = Math.max(0, state.overallRemainingSec - delta);
      }
    },
    nextStep: (state, action: PayloadAction<{ nextDuration: number }>) => {
      state.currentStepIndex += 1;
      state.stepRemainingSec = action.payload.nextDuration * 60;
    },
  },
});

export const { startSession, pauseSession, resumeSession, stopSession, tick, nextStep } = sessionSlice.actions;
export default sessionSlice.reducer;
