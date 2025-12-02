import "./App.css";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const openToast = () => toast("Hello");
  const openToastWarn = () =>
    toast.warn("Warn", { position: "top-left", pauseOnHover: true });
  const openToastInfo = () => toast.info("Info", { position: "top-center" });
  const openToastError = () =>
    toast.error("Error", { position: "bottom-center" });
  const openToastSuccess = () =>
    toast.success("Success", { position: "bottom-left" });
  const openToastDark = () => toast.dark("Dark", { position: "bottom-right" });

  return (
    <>
      <button onClick={openToast}>Open Toast</button>
      <button onClick={openToastWarn}>Open Toast Warn</button>
      <button onClick={openToastInfo}>Open Toast Info</button>
      <button onClick={openToastError}>Open Toast Error</button>
      <button onClick={openToastSuccess}>Open Toast Success</button>
      <button onClick={openToastDark}>Open Toast Dark</button>

      <ToastContainer />
    </>
  );
}

export default App;
