import Mainpageuser from './component/Mainpageuser'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Mainuipage from './admin/Mainuipage'
import Signup from '../src/admin/Signuppage'
import OrderForm from '../src/component/OrderForm';
// import OrderConfirmation from '../component/OrderConfirmation'; // You might need to create this
import OrderDetails from './admin/OrderDetails'; // Import OrderDetails

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Mainpageuser />} />
        <Route path="/order-form" element={<OrderForm />} />
        {/* <Route path="/order-confirmation" element={<OrderConfirmation />} /> */}
        
        {/* Admin Routes */}
        <Route path="/admin/signup" element={<Signup />} />
        <Route path="/admin/*" element={<Mainuipage />} />
        {/* This will handle all /admin/* routes including /admin/orders/123 */}
      </Routes>
    </BrowserRouter>
  )
}

export default App