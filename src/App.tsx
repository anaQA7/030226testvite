import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { PropertyExplorer } from "./components/property-explorer/PropertyExplorer";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<PropertyExplorer />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
