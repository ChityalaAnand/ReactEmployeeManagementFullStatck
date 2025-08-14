import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import CreateEmployeeComponent from './components/CreateEmployeeComponent';


function App() {
  return (
    <div>
      <HeaderComponent/>
    <div className="container">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ListEmployeeComponent />} />
          <Route path="/api/employee/employees" element={<ListEmployeeComponent />} />
          <Route path="/api/employee/addEmployee" element={<CreateEmployeeComponent />} />   
        </Routes> 
      </BrowserRouter>
    </div>
    <FooterComponent/>
    </div>
  );
}

export default App;

