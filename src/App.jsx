import { RouterProvider } from "react-router";
import TheHeader from "./components/TheHeader/TheHeader";
import "./App.css";
import router from "./routes/routes";
function App() {
    return <RouterProvider router={router} />;

}

export default App;
