import React, { useState } from 'react';
import './App.css';
import ScriptExecutor from './components/ScriptExecutor';
import { demoScripts } from './utils/demoScripts';

function App() {
  const [selectedDemo, setSelectedDemo] = useState('timelock');

  return (
    <div className="App">
      <header className="App-header">
        <h1>🪙 Bitcoin Script Visualizer</h1>
        <p>Step through Bitcoin script execution and see the stack in action</p>
      </header>
      
      <div className="demo-selector">
        <label htmlFor="demo-select">Choose a demo script:</label>
        <select 
          id="demo-select"
          value={selectedDemo} 
          onChange={(e) => setSelectedDemo(e.target.value)}
        >
          <optgroup label="Basic Scripts">
            <option value="p2pkh">Pay-to-PubKey-Hash (P2PKH)</option>
            <option value="multisig">2-of-3 Multisig</option>
            <option value="simple">Simple Math Example</option>
            <option value="equality">Equality Check</option>
          </optgroup>
          <optgroup label="BIP65 Payment Channels">
            <option value="timelock">⏰ Time-locked Transaction</option>
            <option value="refundable">💰 Refundable Payment Channel</option>
            <option value="escrow">🤝 Time-locked Escrow</option>
            <option value="atomic_swap">🔄 Atomic Swap with Timeout</option>
            <option value="bidirectional_channel">⚡ Bidirectional Payment Channel</option>
            <option value="inheritance">👨‍👩‍👧 Inheritance/Dead Man's Switch</option>
          </optgroup>
        </select>
      </div>

      <ScriptExecutor 
        key={selectedDemo}
        scriptInput={demoScripts[selectedDemo].input}
        scriptOutput={demoScripts[selectedDemo].output}
        description={demoScripts[selectedDemo].description}
      />
    </div>
  );
}

export default App;
