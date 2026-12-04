import type { ArchEdge, ArchNode } from './chaosModel';

// These frames are a separate reference view, independent of the six deployment planes.
export const PRIVATE_FRAMES = [
  { id: 'privateInference', label: 'FLOW A   /   SYNCHRONOUS PRIVATE INFERENCE     ·     KEY-PINNED TLS 1.3     ·     PROMPT AND RESPONSE STREAM', x: 24, y: 24, w: 1112, h: 135 },
  { id: 'privateReview', label: 'FLOW B   /   ASYNCHRONOUS PRIVATE SAFETY PROCESSING     ·     SELECTED RECORDS ONLY', x: 24, y: 220, w: 1112, h: 250 },
] as const;

export const PRIVATE_NODES: ArchNode[] = [
  { id: 'verifier', plane: 'privateInference', label: 'Client · Verify before sending', sublabel: 'Fresh nonce · Quote, measurement and key checks', x: 44, y: 64, w: 300, h: 76 },
  { id: 'relay', plane: 'privateInference', label: 'Untrusted Routing Edge', sublabel: 'Ciphertext relay only · No private keys', x: 435, y: 64, w: 290, h: 76 },
  { id: 'enclave', plane: 'privateInference', label: 'Attested Inference Enclave · Hardware TEE', sublabel: 'Signed quote binds nonce + ephemeral TLS public key', x: 816, y: 64, w: 300, h: 76 },
  { id: 'private_store', plane: 'privateReview', label: 'Customer-Controlled Encrypted Storage', sublabel: 'Regional · Customer controls keys, retention and access', x: 816, y: 268, w: 300, h: 76 },
  { id: 'review', plane: 'privateReview', label: 'Separate Attested Safety Boundary', sublabel: 'Hardware-attested runtime · No human content access', x: 416, y: 268, w: 310, h: 76 },
  { id: 'signals', plane: 'privateReview', label: 'Output A · Permitted plaintext', sublabel: 'Bounded safety signals and operational metadata', x: 44, y: 268, w: 300, h: 76 },
  { id: 'details', plane: 'privateReview', label: 'Output B · Encrypted detailed results', sublabel: 'Returned to customer-controlled regional storage', x: 816, y: 378, w: 300, h: 76 },
];

export const PRIVATE_EDGES: ArchEdge[] = [
  { id: 'e_private_client', from: 'verifier', to: 'relay', bothWays: true, label: 'Relay the challenge and quote. Send protected prompts only after verification.' },
  { id: 'e_private_tls', from: 'relay', to: 'enclave', bothWays: true, label: 'End-to-end TLS 1.3 terminates inside the enclave. Stream the encrypted response back.' },
  { id: 'e_private_store', from: 'enclave', to: 'private_store', label: 'Asynchronously encrypt and store selected interactions without blocking inference' },
  { id: 'e_review_read', from: 'private_store', to: 'review', label: 'Async read after independent attestation and key authorization' },
  { id: 'e_signal', from: 'review', to: 'signals', label: 'Release only explicitly permitted plaintext fields' },
  { id: 'e_detail', from: 'review', to: 'details', label: 'Encrypt detailed results for return to customer-controlled storage' },
];
