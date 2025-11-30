import React, { useState } from "react";
import type { Page } from "../types";

interface HospedagemFormProps {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}

const HospedagemForm: React.FC<HospedagemFormProps> = ({ setPage }) => {
  const [cliente, setCliente] = useState("");
  const [acomodacao, setAcomodacao] = useState("");
  const [entrada, setEntrada] = useState("");

  const salvar = () => {
    alert(`Hospedagem salva (protótipo)`);
    setPage("hospedagens");
  };

  return (
    <div className="max-w-lg bg-white p-6 shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Registrar Hospedagem</h1>

      <label className="block mb-2">
        <span className="text-sm text-gray-700">Cliente</span>
        <input
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          className="w-full p-2 border rounded mt-1"
          placeholder="Nome do cliente"
        />
      </label>

      <label className="block mb-2">
        <span className="text-sm text-gray-700">Acomodação</span>
        <input
          value={acomodacao}
          onChange={(e) => setAcomodacao(e.target.value)}
          className="w-full p-2 border rounded mt-1"
          placeholder="Número / Tipo da acomodação"
        />
      </label>

      <label className="block mb-3">
        <span className="text-sm text-gray-700">Data de Entrada</span>
        <input
          type="date"
          value={entrada}
          onChange={(e) => setEntrada(e.target.value)}
          className="w-full p-2 border rounded mt-1"
        />
      </label>

      <div className="mt-4 flex gap-2">
        <button onClick={salvar} className="bg-purple-600 text-white px-4 py-2 rounded">
          Salvar
        </button>

        <button
          onClick={() => setPage("hospedagens")}
          className="border px-4 py-2 rounded"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default HospedagemForm;
