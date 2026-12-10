// PSAF-defined proposals and synthetic hypotheses; not runtime control implementations.
import catalog from './agentAssurance.json';

interface AgentProfile {
  id: string;
  title: string;
  requirement: string;
  evidence: string;
}
interface AgentCase {
  id: string;
  title: string;
  control: string;
  hypothesis: string;
  invariant: string;
}
// Typed imports validate the static data shape at build time without repeating object construction.
export const AGENT_PROFILES: readonly AgentProfile[] = catalog.profiles;
export const AGENT_CASES: readonly AgentCase[] = catalog.cases;
