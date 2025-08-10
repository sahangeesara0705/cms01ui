import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import PageManager from "./pages/PageManager";
import Logs from "./pages/Logs";
import FileManager from "./pages/FileManager";
import PageEditor from "./pages/PageEditor";
import ComponentEditor from "./pages/ComponentEditor";

function App() {
  return (
    <Router>
      <div className="h-screen flex flex-col">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/page-manager" element={<PageManager />} />
        <Route path="/logs/activities" element={<Logs />} />
        <Route path="/file-manager" element={<FileManager />} />
        <Route path="/page-editor/:page" element={<PageEditor />} />
        <Route path="/component-editor/:component" element={<ComponentEditor />} />
      </Routes>
      </div>
    </Router>
  );
}

export default App;