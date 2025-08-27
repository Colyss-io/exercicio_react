import { useState } from "react";

export default function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcularIMC = (e) => {
    e.preventDefault();

    if (!altura || !peso) {
      setResultado("Preencha todos os campos!");
      return;
    }

    const alturaM = parseFloat(altura) / 100; // converter cm -> metros
    const imc = (parseFloat(peso) / (alturaM * alturaM)).toFixed(2);

    let classificacao = "";

    if (imc < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imc >= 18.5 && imc < 24.9) {
      classificacao = "Peso normal";
    } else if (imc >= 25 && imc < 29.9) {
      classificacao = "Sobrepeso";
    } else if (imc >= 30 && imc < 34.9) {
      classificacao = "Obesidade Grau I";
    } else if (imc >= 35 && imc < 39.9) {
      classificacao = "Obesidade Grau II";
    } else {
      classificacao = "Obesidade Grau III (mórbida)";
    }

    setResultado(`IMC: ${imc} - ${classificacao}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={calcularIMC}
        className="bg-white shadow-lg rounded-2xl p-6 w-96"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Calculadora de IMC</h1>

        <label className="block mb-2">
          Altura (cm):
          <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            className="w-full border rounded p-2 mt-1"
          />
        </label>

        <label className="block mb-4">
          Peso (kg):
          <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            className="w-full border rounded p-2 mt-1"
          />
        </label>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition"
        >
          Calcular
        </button>

        {resultado && (
          <div className="mt-4 p-3 bg-gray-50 border rounded text-center">
            {resultado}
          </div>
        )}
      </form>
    </div>
  );
}
