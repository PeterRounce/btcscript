import React from 'react';
import './Stack.css';

function Stack({ stack }) {
  return (
    <div className="stack-container">
      <h3>📚 Stack State</h3>
      <div className="stack-visualization">
        {stack.length === 0 ? (
          <div className="empty-stack">Empty Stack</div>
        ) : (
          <div className="stack-items">
            {[...stack].reverse().map((item, idx) => (
              <div 
                key={idx} 
                className={`stack-item ${item === 'TRUE' ? 'true-value' : ''} ${item === 'FALSE' || item === 'FAIL' ? 'false-value' : ''}`}
              >
                <span className="stack-index">
                  [{stack.length - idx - 1}]
                </span>
                <span className="stack-value">{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="stack-info">
        <span>Stack Size: {stack.length}</span>
        {stack.length > 0 && (
          <span>Top: {stack[stack.length - 1]}</span>
        )}
      </div>
    </div>
  );
}

export default Stack;
