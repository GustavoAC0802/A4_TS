import React from "react";
import type { Page } from "../types";

interface AcomodacoesProps {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}

// dados fictícios para exibição
const mockAcomodacoes = [
  { id: 1, numero: "101", tipo: "Suíte Master", capacidade: 4 },
  { id: 2, numero: "202", tipo: "Quarto Luxo", capacidade: 2 },
];

const Acomodacoes: React.FC<AcomodacoesProps> = ({ setPage }) => {
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Acomodações</h1>

        <button
          className="bg-purple-600 text-white px-4 py-2 rounded"
          onClick={() => setPage("acomodacaoForm")}
        >
          + Nova Acomodação
        </button>
      </div>

      <div className="mt-6 bg-white p-4 shadow rounded">
        <table className="w-full text-left">
          <thead className="text-sm text-gray-500">
            <tr>
              <th className="py-2">Número</th>
              <th>Tipo</th>
              <th>Capacidade</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockAcomodacoes.map((a) => (
              <tr key={a.id} className="border-t">
                <td className="py-2">{a.numero}</td>
                <td>{a.tipo}</td>
                <td>{a.capacidade} pessoas</td>
                <td>
                  <button
                    className="text-sm text-green-600 mr-2"
                    onClick={() => alert(`Editar ${a.numero} (protótipo)`)}
                  >
                    Editar
                  </button>

                  <button
                    className="text-sm text-red-600"
                    onClick={() => alert(`Deletar ${a.numero} (protótipo)`)}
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

export default Acomodacoes;
