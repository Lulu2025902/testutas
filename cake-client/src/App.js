import { Provider } from "react-redux";
import myCakeStore from "./store/myCakeStore";
import ShowCakes from "./components/ShowCakes";

function App() {
  return (

    <>
      <Provider store={myCakeStore}>
        <ShowCakes />
      </Provider >
    </>
  );
}

export default App;
