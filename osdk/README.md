<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-cofog-05.1 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-05-v1`
- **Display Name**: COFOG-05.1 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `cofog051ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cofog051ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 10 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Cofog051SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (COFOG-05.1).
- `Cofog051ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `Cofog051CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting COFOG-05.1 concepts to external registries.
- `Cofog051Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for COFOG-05.1.
