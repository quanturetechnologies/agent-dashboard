'use client';

import { useState, useEffect } from 'react';

// Tipos
interface Agent {
  id: string;
  name: string;
  status: 'idle' | 'active' | 'error';
  description: string;
  lastActivity?: string;
}

// Simulación de datos de agentes (luego se conectará a OpenClaw API)
const initialAgents: Agent[] = [
  { id: 'main', name: 'Quantibot', status: 'idle', description: 'Asistente principal' },
  { id: 'pancho', name: 'Pancho', status: 'idle', description: 'Agente de Trading MT4/MT5' },
  { id: 'soporte', name: 'Soporte', status: 'idle', description: 'Atención al cliente' },
  { id: 'quantimiranda', name: 'QuantiMiranda', status: 'idle', description: 'Agente de Miranda' },
];

export default function Home() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [messages, setMessages] = useState<{ role: 'user' | 'agent'; content: string }[]>([]);
  const [input, setInput] = useState('');

  // Simular estado de actividad (luego vendría del API de OpenClaw)
  useEffect(() => {
    const interval = setInterval(() => {
      // Simular cambios aleatorios de estado
      setAgents(prev => prev.map(agent => ({
        ...agent,
        status: Math.random() > 0.8 ? 'active' : 'idle'
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (!input.trim() || !selectedAgent) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    
    // Simular respuesta del agente
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'agent', 
        content: `[${selectedAgent.name}] Mensaje recibido: "${input}". Estoy disponible para ayudarte.` 
      }]);
    }, 1000);
  };

  const getStatusColor = (status: Agent['status']) => {
    switch (status) {
      case 'active': return 'bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.6)]';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">🤖 Agent Dashboard</h1>
        <p className="text-gray-400">Gestión de agentes AI de OpenClaw</p>
      </header>

      {/* Grid de agentes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {agents.map(agent => (
          <div
            key={agent.id}
            onClick={() => setSelectedAgent(agent)}
            className={`
              p-4 rounded-xl cursor-pointer transition-all duration-300 border-2
              ${selectedAgent?.id === agent.id ? 'border-blue-500' : 'border-transparent'}
              ${agent.status === 'active' ? 'bg-gray-800' : 'bg-gray-900'}
              hover:bg-gray-800
            `}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-3 h-3 rounded-full ${getStatusColor(agent.status)}`} />
              <span className="font-semibold">{agent.name}</span>
            </div>
            <p className="text-sm text-gray-400">{agent.description}</p>
            <span className={`text-xs px-2 py-1 rounded ${
              agent.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
            }`}>
              {agent.status === 'active' ? 'Trabajando' : 'Inactivo'}
            </span>
          </div>
        ))}
      </div>

      {/* Chat */}
      {selectedAgent && (
        <div className="bg-gray-900 rounded-xl p-4 max-h-[400px] flex flex-col">
          <h2 className="text-xl font-bold mb-4">Chat con {selectedAgent.name}</h2>
          
          <div className="flex-1 overflow-y-auto mb-4 space-y-2">
            {messages.length === 0 ? (
              <p className="text-gray-500 text-center">Inicia una conversación...</p>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`p-2 rounded ${msg.role === 'user' ? 'bg-blue-900/50 ml-auto' : 'bg-gray-800'}`}>
                  <span className="font-bold">{msg.role === 'user' ? 'Tú' : selectedAgent.name}:</span> {msg.content}
                </div>
              ))
            )}
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Escribe un mensaje..."
              className="flex-1 bg-gray-800 rounded px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSendMessage}
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Enviar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
