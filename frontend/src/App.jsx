import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');
  const [gastos, setGastos] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    carregarGastos();
    carregarTotal();
  }, []);

  const carregarGastos = () => {
    axios.get('http://127.0.0.1:8000/gastos')
      .then(res => setGastos(res.data));
  };

  const carregarTotal = () => {
    axios.get('http://127.0.0.1:8000/total')
      .then(res => setTotal(res.data.total));
  };

  const adicionarGasto = () => {
    if (!descricao || !valor) return alert("Preencha todos os campos!");

    axios.post("http://127.0.0.1:8000/gastos", {
      descricao,
      valor: parseFloat(valor),
      categoria
    }).then(() => {
      setDescricao("");
      setValor("");
      setCategoria("");
      carregarGastos();
      carregarTotal();
    });
  };

  return (
    <div className="App">
      <h1>💰 Controle de Gastos</h1>

      <input
        type="text"
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <input
        type="number"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />
      <input
        type="text"
        placeholder="Categoria"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      />
      <button onClick={adicionarGasto}>Adicionar</button>

      <h2>Total: R$ {total}</h2>

      <ul>
        {gastos.map((g, i) => (
          <li key={i}>
            {g.descricao} - R$ {g.valor} [{g.categoria}]
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
