import { BrowserRouter, Route, Routes } from "react-router-dom";
import Inicio from "./paginas/Inicio";
import SobreMim from "./paginas/SobreMim";
import Menu from "./componentes/Menu";

function App() {
  return (
    <BrowserRouter>
    <Menu></Menu>
      <Routes>
        <Route path="/" element={<Inicio/>}></Route>
        <Route path="/sobremim" element={<SobreMim/>}></Route>
        <Route path="*" element={<div>Página não encontrada</div>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
