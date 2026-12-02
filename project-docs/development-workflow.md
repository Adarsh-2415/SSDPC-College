# Development Workflow

## 1. Core Engineering Principles

To maintain high code quality, predictability, and alignment with institutional goals, all work follows these professional software engineering standards:

1. **Plan Before Implementation:** Thoroughly analyze requirements, architecture, dependencies, and design implications before writing code.
2. **Review & Approval Gates:** Present implementation plans, component structures, and design choices for stakeholder review and approval prior to major coding sessions.
3. **Phased Execution:** Work methodically in defined milestones (e.g., Documentation &rarr; Architecture & Tokens &rarr; Shared Components & Layouts &rarr; Page Assembly &rarr; Content Population &rarr; Verification).
4. **No Premature Coding:** Avoid writing exploratory code or scaffold files before requirements are established and documented.
5. **Zero Unnecessary Dependencies:** Evaluate every potential package rigorously. Reject third-party libraries when native CSS, modern JavaScript, or Astro built-ins achieve the outcome cleanly.
6. **Reusability & Maintainability:** Build modular, strictly typed, self-documenting components with single responsibilities.
7. **Scoped Changes:** Confine edits strictly to the task at hand. Never modify unrelated files or reformat working code arbitrarily.
8. **Clarification Over Assumption:** When faced with ambiguous requirements, conflicting instructions, or unverified data, immediately pause and request clarification.

---

## 2. Phased Development Lifecycle

```text
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│ 1. Plan & Scope │ ──> │ 2. Review Gate  │ ──> │ 3. Implement    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                                         │
┌─────────────────┐     ┌─────────────────┐              │
│ 5. Approval &   │ <── │ 4. Verify &     │ <────────────┘
│    Documentation│     │    Test         │
└─────────────────┘     └─────────────────┘
```

### Phase 1: Planning & Architecture
- Review relevant files in `project-docs/`.
- Break down the request into concrete, testable tasks.
- Draft the implementation approach, identifying affected files and design/technical implications.

### Phase 2: Review Gate
- Share the proposed plan with the project owner.
- Incorporate feedback and secure approval before code modification.

### Phase 3: Modular Implementation
- Write clean, type-safe, accessible code according to project design tokens and guidelines.
- Keep commits cohesive and logically structured.

### Phase 4: Verification & Testing
- Execute build commands (`npm run build`, `npm run check`) to verify zero compiler or bundling errors.
- Test across multiple viewports (Mobile 375px/390px, Tablet 768px, Desktop 1280px/1440px).
- Audit the browser console for JavaScript exceptions, broken asset links, or layout overflow.
- Verify accessibility (keyboard navigation, visible focus, contrast).
- Validate actual functionality—never assume or claim that a feature works without empirical test verification.

### Phase 5: Documentation & Logging
- Log major decisions in [decisions-log.md](file:///c:/Users/Dell/Desktop/SSD%20college%20website/project-docs/decisions-log.md).
- Resolve open questions in [open-questions.md](file:///c:/Users/Dell/Desktop/SSD%20college%20website/project-docs/open-questions.md).
- Update relevant documentation files to reflect the newly established baseline.
