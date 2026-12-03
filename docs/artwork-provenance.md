# Artwork provenance

The two illustrations included in v0.1.0 were drawn for this project using original geometry and typography. They contain no third-party images or bundled font files and are included under the [project license](../LICENSE). The illustrations and their generator are archived in the v0.1.0 tag.

| Artwork | Source |
| --- | --- |
| [Illustrative infographic](https://github.com/amazen33/enterprise-ai-chaos-engineering/blob/v0.1.0/public/assets/reference/illustrative-infographic.svg) | Editable SVG with deliberate omissions for the visual review exercise. The viewer uses system fonts. |
| [Editorial cover](https://github.com/amazen33/enterprise-ai-chaos-engineering/blob/v0.1.0/src/assets/images/chaos-ai-cover.jpg) | Original procedural drawing. To regenerate the JPEG, check out v0.1.0 and run [the generation script](https://github.com/amazen33/enterprise-ai-chaos-engineering/blob/v0.1.0/scripts/generate_artwork.py) with Python and Pillow. Pillow is only used for artwork generation. |

The two images from the initial repository scaffold are absent from the v0.1.0 source tree and builds. Their reuse rights were not established. The Apache-2.0 grant for this release does not cover those earlier files.

## Lab reference diagrams

The current [MCP](../public/media/post-1-mcp-apis-architecture.gif), [runtime governance](../public/media/post-2-inference-harness-governance.gif) and [confidential AI](../public/media/post-3-attested-ai-loop.gif) diagrams were supplied by the project owner for the lab. The MCP and harness GIFs retain their supplied bytes. The enclave GIF retains its frames and has normalized frame delays that match the six-second duration printed in the diagram. The site uses lossless animated WebP versions and first-frame stills at 1600 × 900. The first two loops contain 60 frames over 4.2 seconds. The confidential loop preserves all 90 supplied frames over 6 seconds. The [media manifest](../src/data/seriesMedia.ts) versions the URLs together to refresh cached copies. Older filenames remain available for existing links.
