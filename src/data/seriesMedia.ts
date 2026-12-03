// Keep downloads, animation and reduced-motion stills on the same revision.
function media(name: string, revision: string, loopLabel: string) {
  return {
    animation: `${name}.webp?v=${revision}`,
    gif: `${name}.gif?v=${revision}`,
    preview: `${name}-preview.webp?v=${revision}`,
    width: 1600, height: 900, loopLabel,
  };
}

export const SERIES_MEDIA = {
  mcp: media('post-1-mcp-apis-architecture', 'f894a84b', '4.2-second loop'),
  runtime: media('post-2-inference-harness-governance', '4668e2cf', '4.2-second loop'),
  confidential: media('post-3-attested-ai-loop', '5127896e', '6-second loop'),
};
