
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import ItemList from "./components/ItemList";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
   
        <Route path="/" element={<Login />} />

        <Route
          path="/items"
          element={
            <>
              <Navbar />
              <ItemList />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;