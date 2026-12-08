# Implementation Plan: Quizrunde

**Branch**: None (no Git repository) | **Date**: 2026-12-08 | **Spec**: [spec.md](spec.md)

## Summary

Build a static, English-Latvian shared-screen quiz with a deterministic rules engine, locally persisted state and independently authored, validated content. Start with an end-to-end slice, then finish the wall, content, translations, recovery, results and Pages build.

## Technical Context

**Language/Version**: TypeScript, Node.js for development

**Primary Dependencies**: Vite; test runner chosen at setup

**Storage**: Browser localStorage, versioned state

**Testing**: Node.js test runner with JavaScript test files; automated rule and content validation; documented source and EN/LV review; browser walkthrough at wide and narrow sizes

**Target Platform**: Modern desktop and mobile browsers

**Project Type**: Static client-side web application

**Performance Goals**: All ten fields and both languages remain readable and responsive to input

**Constraints**: No backend, account, API key or runtime translation service; project subpath compatible

**Scale/Scope**: 2–10 people; 30 cards, 300 fields, English and Latvian, exactly three rounds

## Constitution Check

The installed constitution is an unfilled template, so it defines no project gates. User requirements govern the design. Rechecked after design: no conflicts identified.

## Project Structure

### Documentation

```text
specs/001-family-quiz/
  spec.md
  plan.md
  research.md
  data-model.md
  contracts/ui.md
  quickstart.md
  tasks.md
```

### Source Code

```text
src/
  game/         # deterministic state and transitions
  content/      # translations, cards and validation
  ui/           # setup, wall, card and results
  main.ts
tests/          # rule, persistence and content checks
index.html
vite.config.ts
.gitlab-ci.yml
```

**Structure Decision**: One static client; keep game rules and content independent of the UI.

**Implementation order**: Test and complete the core card transitions for both answer modes before connecting the setup, wall and card screens into the first vertical slice. Extend acceptance coverage and the full wall afterward.

## Complexity Tracking

No constitution violations identified.
