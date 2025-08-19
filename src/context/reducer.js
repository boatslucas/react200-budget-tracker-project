export const initialState = {
    incomes: [],
    expenses: []
};
export function appReducer(state, action){
    switch(action.type){
        case 'ADD_INCOME':
            return {
                ...state,
                incomes: [...state.incomes, action.payload]
            };

        case 'DELETE_INCOME':
            return{
                ...state,
                incomes: state.incomes.filter((_, idx) => idx !== action.payload),
            };
        case 'EDIT_INCOME':
            return {
                ...state,
                incomes: state.incomes.map((income, idx) =>
                idx ===action.payload.index
                ? {...income, ...action.payload.updated}
            : income
               ),
            };
            
        case 'ADD_EXPENSE':
                return {
                    ...state,
                    expenses: [...state.expenses, action.payload]
                };
        case 'DELETE_EXPENSE':
            return{
                ...state,
                expenses: state.expenses.filter((_, idx) => idx !== action.payload)
            };
            case 'EDIT_EXPENSE':
    return {
        ...state,
        expenses: state.expenses.map((expense, idx) =>
            idx === action.payload.index
                ? { ...expense, ...action.payload.updated }
                : expense
        )
    };
        default:
            return state;
    }
    }
