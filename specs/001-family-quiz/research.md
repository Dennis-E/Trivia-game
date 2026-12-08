# Research and decisions

## Client architecture

- **Decision**: TypeScript and Vite, without a backend.
- **Rationale**: Explicit requested default, static hosting and no network dependency during play.
- **Alternative**: Server-backed app; rejected because it adds accounts/network and hosting requirements.

## Game transitions

- **Decision**: Pure, validated transitions over a serializable state; UI dispatches one action at a time.
- **Rationale**: Deterministic tests and a single authority for scoring and turn advancement.
- **Alternative**: Scoring inside UI handlers; rejected because replay and reload can duplicate effects.

## Persistence

- **Decision**: Persist a versioned complete state after each committed transition, including revealed-but-unscored fields; surface storage and validation errors.
- **Rationale**: Reload must restore exact scoring phase. Validate persisted state before using it.
- **Alternative**: Save only at card boundaries; rejected because it loses decisions and can award points twice.

## Content

- **Decision**: Stable IDs, separate English and Latvian content, explicit answer variants, source links per field and documented fact and translation checks before release.
- **Rationale**: Language-independent state and completeness checks; source reachability, facts and equivalent translations also require separate verification.
- **Alternative**: Generate translations at runtime; rejected by offline requirement.

## Deployment

- **Decision**: Relative asset base in the production build and publish the build directory with GitLab Pages.
- **Rationale**: Supports a project subpath without a server-side rewrite.
- **Alternative**: Root-relative assets; rejected because project pages can live below a path prefix.
