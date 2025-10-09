import React, { useState, useEffect } from 'react';
import './ScriptExecutor.css';
import { executeScript } from '../utils/scriptInterpreter';
import Stack from './Stack';

function ScriptExecutor({ scriptInput, scriptOutput, description }) {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isExecuting, setIsExecuting] = useState(false);

  useEffect(() => {
    // Reset when script changes
    const executionSteps = executeScript(scriptInput, scriptOutput);
    setSteps(executionSteps);
    setCurrentStep(0);
    setIsExecuting(false);
  }, [scriptInput, scriptOutput]);

  const handleExecute = () => {
    if (currentStep < steps.length - 1) {
      setIsExecuting(true);
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsExecuting(false);
  };

  const currentStepData = steps[currentStep] || { stack: [], description: '', operation: '' };
  const isComplete = currentStep === steps.length - 1;

  return (
    <div className="script-executor">
      <div className="description-box">
        <h3>📝 Script Description</h3>
        <p>{description}</p>
      </div>

      <div className="scripts-display">
        <div className="script-box">
          <h3>ScriptSig (Input)</h3>
          <div className="script-content">
            {scriptInput.map((op, idx) => (
              <span key={idx} className="script-item input-item">
                {op}
              </span>
            ))}
          </div>
        </div>

        <div className="script-box">
          <h3>ScriptPubKey (Output)</h3>
          <div className="script-content">
            {scriptOutput.map((op, idx) => (
              <span key={idx} className="script-item output-item">
                {op}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="execution-area">
        <div className="step-info">
          <h3>
            Step {currentStepData.step} of {steps.length - 1}
            {currentStepData.operation && `: ${currentStepData.operation}`}
          </h3>
          <p className={`step-description ${currentStepData.failed ? 'failed' : ''} ${currentStepData.final ? (currentStepData.success ? 'success' : 'failed') : ''}`}>
            {currentStepData.description}
          </p>
        </div>

        <Stack stack={currentStepData.stack} />

        <div className="controls">
          <button 
            onClick={handleBack}
            disabled={currentStep === 0}
            className="btn btn-back"
          >
            ⬅️ Back
          </button>
          
          <button 
            onClick={handleReset}
            className="btn btn-reset"
          >
            🔄 Reset
          </button>
          
          <button 
            onClick={handleExecute}
            disabled={isComplete}
            className="btn btn-execute"
          >
            {isComplete ? '✅ Complete' : 'Execute ➡️'}
          </button>
        </div>

        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default ScriptExecutor;
