import { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
const App = lazy(() => import("./App.jsx"));
createRoot(document.getElementById("root")).render(
  <Suspense
    fallback={
      <div className="font-bold text-4xl flex justify-center items-center h-screen bg-green-100">
        Loading...
        <p className="inline-block text-center w-10 h-10 rounded-full animate-spin border-b-4 border-b-cyan-600"></p>
      </div>
    }
  >
    <App />
  </Suspense>,
);
