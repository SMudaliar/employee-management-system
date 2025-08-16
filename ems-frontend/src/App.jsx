import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import EmployeeComponents from "./components/EmployeeComponents";
import UpdateEmployeeComponent from "./components/UpdateEmployeeComponent";

function App() {
  return (
    <>

    {/* <ListEmployeeComponent /> */}

<BrowserRouter>
<Routes>
  <Route path="/" element ={<ListEmployeeComponent/>}></Route>
   <Route path="/employee" element ={<ListEmployeeComponent/>}></Route>
  <Route path="/add-employee" element ={<EmployeeComponents/>}></Route>
  <Route path="/update-employee/:id" element={<UpdateEmployeeComponent />}></Route>
</Routes>
</BrowserRouter>

    </>
  );
}

export default App;
