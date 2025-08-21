import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import CreateEmployeeComponent from './components/CreateEmployeeComponent';


function App() {
  return (
    <Router>
      <div>
        <HeaderComponent />
        <div className="container">
          <Routes>
            <Route path="/" element={<ListEmployeeComponent />} />
            <Route path="/api/employee/employees" element={<ListEmployeeComponent />} />
            <Route path="/api/employee/addEmployee" element={<CreateEmployeeComponent />} />
          </Routes>

        </div>
        <FooterComponent />
      </div>
    </Router>
  );
}

export default App;

