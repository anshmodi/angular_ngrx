export interface CounterState {
    counter: number;
    toggleCustomInput: boolean;
}

export const initialState: CounterState = {
    counter: 0,
    toggleCustomInput: false
};