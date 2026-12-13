import {CREATE_BRAND, GET_ALL_BRAND, GET_ERROR, GET_One_BRAND} from '../types/Types'

const inial={
    brand:[],
    oneBrand:[],
    loading:true,
}

const brandReducer=(state=inial,action)=>{
    switch(action.type){
        case GET_ALL_BRAND:
            return {
                ...state,
                brand:action.payload,
                loading:false
            }
        case CREATE_BRAND:
            return{
                brand:action.payload,
                loading:false
            }
        case GET_One_BRAND:
            return {
                ...state,
                oneBrand:action.payload,
                loading:false
            }
        case GET_ERROR:
            // Keep the brands already in the store so a failed request does not
            // empty the brand filter.
            return{
                ...state,
                error:action.payload
            }
        default:
            return state;
    }
}

export default brandReducer
