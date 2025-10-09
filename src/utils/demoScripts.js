export const demoScripts = {
  p2pkh: {
    description: "Standard Pay-to-PubKey-Hash transaction. The scriptSig provides a signature and public key, which are verified against the hash in the scriptPubKey.",
    input: ['<sig>', '<pubKey>'],
    output: ['OP_DUP', 'OP_HASH160', '<pubKeyHash>', 'OP_EQUALVERIFY', 'OP_CHECKSIG']
  },
  multisig: {
    description: "2-of-3 Multisignature script. Requires 2 out of 3 valid signatures to spend the funds.",
    input: ['OP_0', '<sig1>', '<sig2>'],
    output: ['OP_2', '<pubKey1>', '<pubKey2>', '<pubKey3>', 'OP_3', 'OP_CHECKMULTISIG']
  },
  simple: {
    description: "Simple arithmetic demonstration: Add 2 and 3, then verify the result equals 5.",
    input: ['2', '3'],
    output: ['OP_ADD', '5', 'OP_EQUAL']
  },
  equality: {
    description: "Equality check: Verifies that the provided value matches the expected value.",
    input: ['42'],
    output: ['42', 'OP_EQUAL']
  },
  // BIP65 Payment Channel Scripts
  timelock: {
    description: "BIP65 Time-locked Transaction: Funds can only be spent after a specific time (block height or timestamp). Used for scheduled payments or escrow with time constraints.",
    input: ['<sig>', '<pubKey>'],
    output: ['<locktime:500000>', 'OP_CHECKLOCKTIMEVERIFY', 'OP_DROP', 'OP_DUP', 'OP_HASH160', '<pubKeyHash>', 'OP_EQUALVERIFY', 'OP_CHECKSIG']
  },
  refundable: {
    description: "BIP65 Refundable Payment Channel: Allows refund after timeout. The payer can reclaim funds if the payee doesn't claim them before the locktime expires. Used in bidirectional payment channels.",
    input: ['<refundSig>', '<payerPubKey>'],
    output: ['OP_IF', '<locktime:600000>', 'OP_CHECKLOCKTIMEVERIFY', 'OP_DROP', 'OP_DUP', 'OP_HASH160', '<payerPubKeyHash>', 'OP_ELSE', 'OP_DUP', 'OP_HASH160', '<payeePubKeyHash>', 'OP_ENDIF', 'OP_EQUALVERIFY', 'OP_CHECKSIG']
  },
  escrow: {
    description: "BIP65 Time-locked Escrow: Two-party escrow with timeout. Requires both parties to sign (2-of-2 multisig) before timeout, or allows refund to payer after timeout. Protects both parties.",
    input: ['OP_0', '<sig1>', '<sig2>'],
    output: ['OP_IF', 'OP_2', '<buyerPubKey>', '<sellerPubKey>', 'OP_2', 'OP_CHECKMULTISIG', 'OP_ELSE', '<locktime:700000>', 'OP_CHECKLOCKTIMEVERIFY', 'OP_DROP', '<buyerPubKey>', 'OP_CHECKSIG', 'OP_ENDIF']
  },
  atomic_swap: {
    description: "BIP65 Atomic Swap with Timeout: Cross-chain atomic swap using hash locks and time locks. Party A can claim with secret before timeout, or Party B gets refund after timeout. Ensures fair exchange.",
    input: ['<secret>', '<sigA>', '<pubKeyA>'],
    output: ['OP_IF', 'OP_SHA256', '<secretHash>', 'OP_EQUALVERIFY', 'OP_DUP', 'OP_HASH160', '<pubKeyHashA>', 'OP_ELSE', '<locktime:800000>', 'OP_CHECKLOCKTIMEVERIFY', 'OP_DROP', 'OP_DUP', 'OP_HASH160', '<pubKeyHashB>', 'OP_ENDIF', 'OP_EQUALVERIFY', 'OP_CHECKSIG']
  },
  bidirectional_channel: {
    description: "BIP65 Bidirectional Payment Channel: Commitment transaction for payment channel. Each party can update channel state cooperatively, or close unilaterally after timeout with latest commitment. Enables Lightning-like micropayments.",
    input: ['<commitSig>', '<pubKey>'],
    output: ['<locktime:900000>', 'OP_CHECKLOCKTIMEVERIFY', 'OP_DROP', 'OP_2', '<alicePubKey>', '<bobPubKey>', 'OP_2', 'OP_CHECKMULTISIG']
  },
  inheritance: {
    description: "BIP65 Inheritance/Dead Man's Switch: Allows primary owner to spend anytime, but beneficiary can only spend after locktime. Used for inheritance planning where funds automatically transfer if owner becomes inactive.",
    input: ['<ownerSig>', '<ownerPubKey>'],
    output: ['OP_IF', 'OP_DUP', 'OP_HASH160', '<ownerPubKeyHash>', 'OP_ELSE', '<locktime:1000000>', 'OP_CHECKLOCKTIMEVERIFY', 'OP_DROP', 'OP_DUP', 'OP_HASH160', '<beneficiaryPubKeyHash>', 'OP_ENDIF', 'OP_EQUALVERIFY', 'OP_CHECKSIG']
  }
};
