import "./App.css";
import { useSelector, useDispatch } from "react-redux";

function App() {
  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  const addProduct = () => {
    dispatch({
      type: "ADD_PRODUCT",
      payload: {
        id: 1,
        name: "iPhone",
        price: 50000,
      },
    });
  };

  return (
    <>
      <div>
        <h1>Hello</h1>

        <button onClick={addProduct}>Add Product</button>
      </div>
    </>
  );
}

export default App;
