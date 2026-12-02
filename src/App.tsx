import { HashRouter } from "react-router";
import { AppRoutes } from "./routes/appRoutes";
import "./App.css";

export function App() {
  return (
    <HashRouter>
      <div className="mainContainer">
        <AppRoutes />
      </div>
    </HashRouter>
  );
}
