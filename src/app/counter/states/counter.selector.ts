import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CounterState } from "./counter.state";

const getCounterSelector = createFeatureSelector<CounterState>('counter');

const getcounter = createSelector(getCounterSelector, (state)=>{
    return state.counter;
})

const getToggle = createSelector(getCounterSelector, (state)=> {
    return state.toggleCustomInput;
})