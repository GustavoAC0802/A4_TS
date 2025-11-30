import { useState } from "react";
import type { Page } from "./types";

import Home from "./pages/Home";
import Clientes from "./pages/Clientes";
import ClienteForm from "./pages/ClienteForm";
import Acomodacoes from "./pages/Acomodacoes";
import AcomodacaoForm from "./pages/AcomodacoesForm";
import Hospedagens from "./pages/Hospedagens";
import HospedagemForm from "./pages/HospedagensForm";

function App() {
  const [page, setPage] = useState<Page>("home");

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home />;

      case "clientes":
        return <Clientes setPage={setPage} />;

      case "clienteForm":
        return <ClienteForm setPage={setPage} />;

      case "acomodacoes":
        return <Acomodacoes setPage={setPage} />;

      case "acomodacaoForm":
        return <AcomodacaoForm setPage={setPage} />;

      case "hospedagens":
        return <Hospedagens setPage={setPage} />;

      case "hospedagemForm":
        return <HospedagemForm setPage={setPage} />;

      default:
        return <Home />;
    }
  };

return (
  <div className="min-h-screen bg-gray-100">

    {/* NAVBAR FIXA */}
    <header className="fixed top-0 left-0 w-full bg-purple-800 text-white px-6 py-4 z-50 shadow">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">Atlantis</h1>

        <nav className="flex gap-4">
          <button onClick={() => setPage("home")} className="hover:bg-purple-700 px-3 py-1 rounded">
            Home
          </button>

          <button onClick={() => setPage("clientes")} className="hover:bg-purple-700 px-3 py-1 rounded">
            Clientes
          </button>

          <button onClick={() => setPage("acomodacoes")} className="hover:bg-purple-700 px-3 py-1 rounded">
            Acomodações
          </button>

          <button onClick={() => setPage("hospedagens")} className="hover:bg-purple-700 px-3 py-1 rounded">
            Hospedagens
          </button>
        </nav>
      </div>
    </header>

    {/* CONTEÚDO */}
    <main className="p-8 mt-16 max-w-6xl mx-auto">
      {renderPage()}
    </main>

  </div>
);
}

export default App;
