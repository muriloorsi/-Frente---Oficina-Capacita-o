// src/screens/armazenamento/index.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 

const Armazenamento: React.FC = () => {
  const [dados, setDados] = useState<any[]>([]);
  const navigate = useNavigate(); 
  useEffect(() => {
    fetch("/api/armazenamento")
      .then(res => res.json())
      .then(data => setDados(data.data))
      .catch(() => setDados([]));
  }, []);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    navigate("/");
  };

  return (
    <div>
      <h2>Armazenamento de Dados</h2>
      <pre>{JSON.stringify(dados, null, 2)}</pre>
      <button onClick={handleLogout}>Sair</button>
    </div>
  );
};

export default Armazenamento;