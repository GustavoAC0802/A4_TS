// src/pages/ClienteForm.tsx
import React, { useState } from "react";
import type { Page } from "../types";

interface ClienteFormProps {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}

const ClienteForm: React.FC<ClienteFormProps> = ({ setPage }) => {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");

  const handleSalvar = () => {
    // apenas protótipo: mostra dados e volta à lista
    console.log({ nome, cpf, telefone });
    alert("Cliente salvo (simulação)");
    setPage("clientes");
  };

  return (
    <div className="max-w-lg bg-white p-6 shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Cadastrar Cliente</h1>

      <label className="block mb-2">
        <span className="text-sm text-gray-700">Nome</span>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full p-2 border rounded mt-1"
          placeholder="Nome completo"
        />
      </label>

      <label className="block mb-2">
        <span className="text-sm text-gray-700">CPF</span>
        <input
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          className="w-full p-2 border rounded mt-1"
          placeholder="000.000.000-00"
        />
      </label>

      <label className="block mb-2">
        <span className="text-sm text-gray-700">Telefone</span>
        <input
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          className="w-full p-2 border rounded mt-1"
          placeholder="(11) 9xxxx-xxxx"
        />
      </label>

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleSalvar}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Salvar
        </button>

        <button
          onClick={() => setPage("clientes")}
          className="border px-4 py-2 rounded"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default ClienteForm;
