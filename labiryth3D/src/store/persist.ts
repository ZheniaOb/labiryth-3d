import { type RecordsState } from "./recordsSlice";
import { LEVELS } from "../game/levels";

export function saveRecords(records: RecordsState): void {
  for (const [name, time] of Object.entries(records.best)) {
    if (time !== undefined) {
      localStorage.setItem("record:" + name, String(time));
    }
  }
}


export function loadRecords(): RecordsState {
    const best: RecordsState["best"] = {};

    for(const level of LEVELS) {
        const raw = localStorage.getItem("record:" + level.name);

        if(raw !== null && Number.isFinite(Number(raw))) {
           best[level.name] = Number(raw);
        }
    }

    return {best};
}