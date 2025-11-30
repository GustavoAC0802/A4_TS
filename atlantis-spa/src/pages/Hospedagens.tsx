import React from "react";
import type { Page } from "../types";

interface HospedagensProps {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}

const mockHospedagens = [
  {
    id: 1,
    cliente: "João Silva",
    acomodacao: "Suíte Master 101",
    entrada: "10/01/2025",
    status: "Ativa",
  },
  {
    id: 2,
    cliente: "Maria Souza",
    acomodacao: "Quarto 202",
    entrada: "08/01/2025",
    status: "Finalizada",
  },
];

const Hospedagens: React.FC<HospedagensProps> = ({ setPage }) => {
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Hospedagens</h1>

        <button
          className="bg-purple-600 text-white px-4 py-2 rounded"
          onClick={() => setPage("hospedagemForm")}
        >
          + Nova Hospedagem
        </button>
      </div>

      <div className="mt-6 bg-white p-4 shadow rounded">
        <table className="w-full text-left">
          <thead className="text-sm text-gray-500">
            <tr>
              <th className="py-2">Cliente</th>
              <th>Acomodação</th>
              <th>Entrada</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {mockHospedagens.map((h) => (
              <tr key={h.id} className="border-t">
                <td className="py-2">{h.cliente}</td>
                <td>{h.acomodacao}</td>
                <td>{h.entrada}</td>
                <td>{h.status}</td>
                <td>
                  <button
                    className="text-sm text-green-600 mr-2"
                    onClick={() => alert(`Editar hospedagem #${h.id}`)}
                  >
                    Editar
                  </button>

                  <button
                    className="text-sm text-blue-600 mr-2"
                    onClick={() => alert(`Finalizar hospedagem #${h.id}`)}
                  >
                    Finalizar
                  </button>

                  <button
                    className="text-sm text-red-600"
                    onClick={() => alert(`Excluir hospedagem #${h.id}`)}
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

export default Hospedagens;
