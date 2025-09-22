import { Suspense } from "react";
import "./App.css";
import Bottles from "./Bottles";

const bottlesPromise = fetch("./bottles.json").then((res) => res.json());
// .then((data) => console.log(data));

function App() {
  return (
    <>
      <h1>Vite + React</h1>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Bottles bottlesPromise={bottlesPromise} />
      </Suspense>
    </>
  );
}

export default App;
