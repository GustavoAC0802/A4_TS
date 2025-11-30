// src/pages/Clientes.tsx
import React from "react";
import type { Page } from "../types";

interface ClientesProps {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}

const mockClientes = [
  { id: 1, nome: "João Silva", cpf: "111.111.111-11", telefone: "(11) 99999-0000" },
  { id: 2, nome: "Maria Souza", cpf: "222.222.222-22", telefone: "(11) 98888-1111" },
];

const Clientes: React.FC<ClientesProps> = ({ setPage }) => {
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Clientes</h1>
        <button
          className="bg-purple-600 text-white px-4 py-2 rounded"
          onClick={() => setPage("clienteForm")}
        >
          + Novo Cliente
        </button>
      </div>

      <div className="mt-6 bg-white p-4 shadow rounded">
        <table className="w-full text-left">
          <thead className="text-sm text-gray-500">
            <tr>
              <th className="py-2">Nome</th>
              <th>CPF</th>
              <th>Telefone</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockClientes.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="py-2">{c.nome}</td>
                <td>{c.cpf}</td>
                <td>{c.telefone}</td>
                <td>
                  <button
                    className="text-sm text-blue-600 mr-2"
                    onClick={() => alert(`Visualizar ${c.nome} (apenas protótipo)`)}
                  >
                    Ver
                  </button>
                  <button
                    className="text-sm text-green-600 mr-2"
                    onClick={() => alert(`Editar ${c.nome} (apenas protótipo)`)}
                  >
                    Editar
                  </button>
                  <button
                    className="text-sm text-red-600"
                    onClick={() => alert(`Deletar ${c.nome} (apenas protótipo)`)}
                  >
                    Deletar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Clientes;
