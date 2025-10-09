// Bitcoin Script Interpreter
// Simulates basic Bitcoin script operations

export function executeScript(scriptInput, scriptOutput) {
  const steps = [];
  const stack = [];
  const combinedScript = [...scriptInput, ...scriptOutput];
  
  // Initial state
  steps.push({
    step: 0,
    operation: 'Initial State',
    stack: [...stack],
    description: 'Starting script execution with empty stack'
  });

  // Execute each operation
  for (let i = 0; i < combinedScript.length; i++) {
    const op = combinedScript[i];
    let description = '';

    try {
      if (op === 'OP_DUP') {
        if (stack.length === 0) throw new Error('Stack empty for OP_DUP');
        const top = stack[stack.length - 1];
        stack.push(top);
        description = `Duplicate top stack item: ${top}`;
        
      } else if (op === 'OP_HASH160') {
        if (stack.length === 0) throw new Error('Stack empty for OP_HASH160');
        const top = stack.pop();
        const hash = `<hash(${top})>`;
        stack.push(hash);
        description = `Hash the top item (SHA256 + RIPEMD160): ${top} → ${hash}`;
        
      } else if (op === 'OP_EQUALVERIFY') {
        if (stack.length < 2) throw new Error('Not enough items for OP_EQUALVERIFY');
        const a = stack.pop();
        const b = stack.pop();
        if (a !== b) {
          description = `Verify equality: ${b} ≠ ${a} (FAILED)`;
          stack.push('FAIL');
          steps.push({
            step: i + 1,
            operation: op,
            stack: [...stack],
            description,
            failed: true
          });
          break;
        }
        description = `Verify equality: ${b} = ${a} (passed, items removed)`;
        
      } else if (op === 'OP_EQUAL') {
        if (stack.length < 2) throw new Error('Not enough items for OP_EQUAL');
        const a = stack.pop();
        const b = stack.pop();
        const result = a === b ? 'TRUE' : 'FALSE';
        stack.push(result);
        description = `Check equality: ${b} = ${a} → ${result}`;
        
      } else if (op === 'OP_CHECKSIG') {
        if (stack.length < 2) throw new Error('Not enough items for OP_CHECKSIG');
        const pubKey = stack.pop();
        const sig = stack.pop();
        // Simplified: assume signature is valid if both exist
        const isValid = sig.includes('sig') && pubKey.includes('pubKey');
        stack.push(isValid ? 'TRUE' : 'FALSE');
        description = `Verify signature ${sig} with ${pubKey} → ${isValid ? 'TRUE' : 'FALSE'}`;
        
      } else if (op === 'OP_CHECKMULTISIG') {
        // Simplified multisig check
        // Format: OP_0 sig1 sig2 OP_2 pubkey1 pubkey2 pubkey3 OP_3 OP_CHECKMULTISIG
        if (stack.length < 4) throw new Error('Not enough items for OP_CHECKMULTISIG');
        
        const nPubKeys = parseInt(stack.pop().replace('OP_', ''));
        const pubKeys = [];
        for (let j = 0; j < nPubKeys; j++) {
          pubKeys.push(stack.pop());
        }
        
        const nSigs = parseInt(stack.pop().replace('OP_', ''));
        const sigs = [];
        for (let j = 0; j < nSigs; j++) {
          sigs.push(stack.pop());
        }
        
        stack.pop(); // Remove OP_0 (bug in Bitcoin)
        
        // Simplified validation
        const isValid = sigs.length >= nSigs && pubKeys.length >= nPubKeys;
        stack.push(isValid ? 'TRUE' : 'FALSE');
        description = `Check ${nSigs} of ${nPubKeys} multisig → ${isValid ? 'TRUE' : 'FALSE'}`;
        
      } else if (op === 'OP_ADD') {
        if (stack.length < 2) throw new Error('Not enough items for OP_ADD');
        const b = parseFloat(stack.pop());
        const a = parseFloat(stack.pop());
        const result = (a + b).toString();
        stack.push(result);
        description = `Add: ${a} + ${b} = ${result}`;
        
      } else if (op === 'OP_DROP') {
        if (stack.length === 0) throw new Error('Stack empty for OP_DROP');
        const dropped = stack.pop();
        description = `Drop top item from stack: ${dropped}`;
        
      } else if (op === 'OP_CHECKLOCKTIMEVERIFY') {
        if (stack.length === 0) throw new Error('Stack empty for OP_CHECKLOCKTIMEVERIFY');
        const locktime = stack[stack.length - 1]; // Peek, don't pop
        // Simplified: assume current time/block height is always valid
        description = `Verify locktime ${locktime} has passed (assumed valid in demo)`;
        
      } else if (op === 'OP_IF') {
        // Simplified IF handling - just note it in the description
        stack.push(op);
        description = `Begin conditional IF block`;
        
      } else if (op === 'OP_ELSE') {
        stack.push(op);
        description = `ELSE branch of conditional`;
        
      } else if (op === 'OP_ENDIF') {
        // Clean up IF/ELSE markers
        const markers = [];
        while (stack.length > 0 && (stack[stack.length - 1] === 'OP_IF' || stack[stack.length - 1] === 'OP_ELSE')) {
          markers.push(stack.pop());
        }
        description = `End conditional block (removed ${markers.length} marker(s))`;
        
      } else if (op === 'OP_SHA256') {
        if (stack.length === 0) throw new Error('Stack empty for OP_SHA256');
        const top = stack.pop();
        const hash = `<sha256(${top})>`;
        stack.push(hash);
        description = `SHA256 hash: ${top} → ${hash}`;
        
      } else if (op.startsWith('OP_')) {
        // Handle numeric opcodes like OP_0, OP_2, OP_3
        if (op.match(/^OP_\d+$/)) {
          const num = op.replace('OP_', '');
          stack.push(op);
          description = `Push ${op} (value: ${num})`;
        } else {
          stack.push(op);
          description = `Push operation: ${op}`;
        }
        
      } else {
        // Push data onto stack
        stack.push(op);
        description = `Push data: ${op}`;
      }

      steps.push({
        step: i + 1,
        operation: op,
        stack: [...stack],
        description
      });
      
    } catch (error) {
      steps.push({
        step: i + 1,
        operation: op,
        stack: [...stack],
        description: `Error: ${error.message}`,
        failed: true
      });
      break;
    }
  }

  // Final validation
  const success = stack.length > 0 && 
                  (stack[stack.length - 1] === 'TRUE' || 
                   stack[stack.length - 1] === true ||
                   (stack.length === 1 && stack[0] !== 'FALSE' && stack[0] !== 'FAIL'));

  steps.push({
    step: steps.length,
    operation: 'Verification',
    stack: [...stack],
    description: success 
      ? '✅ Script execution successful! Transaction is valid.'
      : '❌ Script execution failed. Transaction is invalid.',
    final: true,
    success
  });

  return steps;
}
