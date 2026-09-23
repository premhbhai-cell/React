const myState = {
    products: [],
};


const myAction = {
    type: "ADD_PRODUCT",
};

const productReducer = (state = myState, action = myAction) => {
    return state;
};

export default productReducer;