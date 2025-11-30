import React, { useState } from "react";
import type { Page } from "../types";

interface AcomodacaoFormProps {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
}

const opcoes = [
  {
    nome: "Casal Simples",
    solteiro: 0,
    casal: 1,
    suite: 1,
    clima: "Sim",
    garagem: 1,
  },
  {
    nome: "Família Simples",
    solteiro: 2,
    casal: 1,
    suite: 1,
    clima: "Sim",
    garagem: 1,
  },
  {
    nome: "Família Mais",
    solteiro: 5,
    casal: 1,
    suite: 2,
    clima: "Sim",
    garagem: 2,
  },
  {
    nome: "Família Super",
    solteiro: 6,
    casal: 2,
    suite: 3,
    clima: "Sim",
    garagem: 2,
  },
  {
    nome: "Solteiro Simples",
    solteiro: 1,
    casal: 0,
    suite: 1,
    clima: "Sim",
    garagem: 0,
  },
  {
    nome: "Solteiro Mais",
    solteiro: 0,
    casal: 1,
    suite: 1,
    clima: "Sim",
    garagem: 1,
  },
];

const AcomodacaoForm: React.FC<AcomodacaoFormProps> = ({ setPage }) => {
  const [tipo, setTipo] = useState("");

  const selecionada = opcoes.find((o) => o.nome === tipo);

  const salvar = () => {
    if (!selecionada) {
      alert("Selecione um tipo de acomodação");
      return;
    }

    alert(`
Acomodação salva (protótipo):

Tipo: ${selecionada.nome}
Camas solteiro: ${selecionada.solteiro}
Camas casal: ${selecionada.casal}
Suítes: ${selecionada.suite}
Climatização: ${selecionada.clima}
Garagem: ${selecionada.garagem}
    `);

    setPage("acomodacoes");
  };

  return (
    <div className="max-w-lg bg-white p-6 shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Criar Acomodação</h1>

      {/* Seleção do tipo */}
      <label className="block mb-4">
        <span className="text-sm text-gray-700">Tipo de Acomodação</span>
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className="w-full p-2 border rounded mt-1"
        >
          <option value="">Selecione...</option>
          {opcoes.map((o) => (
            <option key={o.nome} value={o.nome}>
              {o.nome}
            </option>
          ))}
        </select>
      </label>

      {selecionada && (
        <div className="space-y-2 bg-gray-50 p-4 rounded border">
          <h2 className="text-lg font-semibold text-purple-700">Configurações</h2>

          <p><strong>Camas de Solteiro:</strong> {selecionada.solteiro}</p>
          <p><strong>Camas de Casal:</strong> {selecionada.casal}</p>
          <p><strong>Suítes:</strong> {selecionada.suite}</p>
          <p><strong>Climatização:</strong> {selecionada.clima}</p>
          <p><strong>Garagens:</strong> {selecionada.garagem}</p>
        </div>
      )}

      <div className="mt-6 flex gap-2">
        <button
          onClick={salvar}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Salvar
        </button>

        <button
          onClick={() => setPage("acomodacoes")}
          className="border px-4 py-2 rounded"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default AcomodacaoForm;
