import "./App.css";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const openToast = () => toast("Hello");
  return (
    <>
      <button onClick={openToast}>Open Toast</button>
      <ToastContainer />
    </>
  );
}

export default App;
