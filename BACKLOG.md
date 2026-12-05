# Computational Atlas Backlog

This backlog is intentionally incremental. Add or improve one useful learning experience at a time while the school work continues.

## Working priorities

- **P0 — Now:** Small improvements that make the current chapters clearer or easier to study.
- **P1 — Next:** High-value additions that strengthen the existing learning path.
- **P2 — Later:** Larger courses, projects, or platform features that can wait until the core material is stable.

## Existing topic improvements

### P0 — Add review questions to every section

Add three to five questions at the end of each major section:

- What problem does this concept solve?
- When would you use it?
- What is one trade-off or limitation?
- How is it different from a related concept?

Start with the current Software Design Patterns, Selection of Design Patterns, and Software Architecture Analysis chapters.

### P0 — Add a glossary and cross-links

Create a shared glossary for terms such as abstraction, coupling, cohesion, aggregate root, bounded context, architecture pattern, design pattern, scalability, and technical debt.

Each definition should link to the section where the term is taught. Add “Related concepts” links at the bottom of each chapter.

### P0 — Add “simple explanation” and “technical definition” wording

Keep the beginner-friendly explanation, but add an optional technical definition for school review and job interviews.

Suggested pattern:

> **Simple:** A repository is a doorway to stored data.
>
> **Technical:** A repository abstracts persistence operations from the domain model.

### P0 — Add chapter objectives and completion checks

Each chapter should begin with three to six learning objectives and end with a short checklist such as:

- I can explain the concept in plain language.
- I can identify when it is useful.
- I can describe one trade-off.
- I can recognize it in code or a diagram.

### P1 — Add quizzes and scenario questions

Use short interactive questions instead of only definitions. Examples:

- Which pattern would help two incompatible interfaces work together?
- Which architecture fits high-volume asynchronous events?
- Which diagram models database relationships?
- Which quality attribute is driving this decision?

Show the answer explanation, not just a score.

### P1 — Add “common mistake” callouts

Examples for the current material:

- A pattern is not automatically better than a simple function.
- Singleton can create hidden shared state and make testing harder.
- Microservices are not automatically more scalable than a well-designed monolith.
- UML class diagrams and ER diagrams answer different questions.
- Refactoring should preserve behavior and be protected by tests.
- A green test suite is evidence, not proof that a release has no risk.

### P1 — Add small end-of-chapter projects

- **Design patterns:** Build a checkout system using Factory, Strategy, Observer, and Decorator.
- **Architecture analysis:** Model a course-registration system with UML and ER diagrams.
- **Implementation:** Build a small Python prototype from requirements, then document the architecture decision.

Each project should include requirements, a design artifact, code, tests, and a short reflection on trade-offs.

## Future course backlog

### P1 — Git and collaborative development

- Branches, commits, pull requests, merge conflicts
- Code review and commit quality
- Issues, project boards, and release tags
- GitHub portfolio practices

### P1 — Backend, APIs, and databases

- HTTP, REST, JSON, and API contracts
- Authentication and authorization
- SQL, indexes, transactions, and migrations
- Caching, queues, rate limiting, and error handling
- OpenAPI documentation and API testing

### P1 — Testing and quality engineering

- Unit, integration, system, acceptance, and contract testing
- Test doubles and dependency injection
- Test-driven development
- Performance and security testing
- Testing in CI/CD

### P1 — Containers, CI/CD, and cloud

- Linux command line fundamentals
- Docker and image design
- CI pipelines and deployment gates
- IaaS, PaaS, SaaS in practice
- Environment configuration and secrets
- Kubernetes fundamentals

### P1 — Security engineering

- OWASP Top 10
- Input validation and output encoding
- Authentication, authorization, and sessions
- Encryption and secrets management
- Dependency and software supply-chain security
- Threat modeling

### P1 — Observability and production operations

- Logs, metrics, and traces
- Health checks and alerting
- SLIs, SLOs, and error budgets
- Incident response and postmortems
- Rollbacks and feature flags

### P2 — AI-assisted software engineering

- Using AI for exploration, coding, testing, and documentation
- Reviewing generated code for correctness and security
- Prompting for architecture and debugging
- AI agents and tool use
- Privacy, licensing, hallucinations, and verification
- Building a small AI-enabled application

### P2 — TypeScript and Python learning paths

Create parallel examples where useful:

- Python for algorithms, automation, backend, data, and AI
- TypeScript for web applications and full-stack development

Avoid teaching every framework. Focus on transferable concepts first.

## Website and learning-experience improvements

### P0 — Improve navigation labels

Keep the current floating navigation, but add visible chapter and part labels so learners always know where they are.

### P1 — Add progress tracking

Track completed sections locally in the browser. Include a reset button and do not require an account initially.

### P1 — Add review mode

Create a mixed review mode that pulls questions from completed chapters. Include spaced review for concepts the learner misses.

### P1 — Add code playgrounds

Start with small, safe examples:

- Pattern selection
- Aggregate behavior
- Refactoring before and after
- Architecture decision scenarios

Later, consider a sandboxed Python or JavaScript editor if the maintenance cost is reasonable.

### P2 — Add project submissions

Let learners save a project brief, architecture decision record, diagram, code link, and reflection. The first version can simply export a Markdown report.

### P2 — Add accessibility and performance review

- Keyboard-test every interactive control
- Check focus states and color contrast
- Add reduced-motion support consistently
- Keep code examples readable on small screens
- Consider code splitting as the guide grows

## Architecture and content consistency checks

- Use the same structure for every chapter: goals → explanation → example → interaction → review.
- Distinguish design patterns from architecture patterns consistently.
- Label examples as conceptual, pseudocode, or runnable code.
- Add a trade-off whenever a pattern or architecture is introduced.
- Prefer one realistic running example, such as a course-registration system, across multiple chapters.
- Review older content periodically because tools, cloud services, and AI practices change quickly.

## Suggested next work session

1. Add learning objectives and review questions to Chapter 1.
2. Add a glossary for the terms already used in Chapters 1–4.
3. Add one end-of-chapter project for Software Architecture Analysis.
4. Add a small quiz to the existing pattern and architecture interactives.

