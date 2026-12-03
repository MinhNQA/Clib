# Software Design Description

## C-Libary Library Management System

**Version:** 0.1 (draft)  
**Prepared by:** Project team  
**Date:** 2026-12-03  
**Status:** Proposed target design; confirm open decisions in Appendix A

> **Evidence and scope note:** This document describes the intended full-stack product based on the repository’s `PROJECT_STATE.md`, the implemented domain workflows and data types, and the requested MERN direction. The React app currently in this repository is a mock/demo frontend: its seed data, localStorage state, demo login controls, and visual layout do not define production UI, backend behavior, or deployment. UI descriptions below are capability requirements, not a claim that the current screens are final. The supplied meeting PDF could not be text-extracted in this environment; meeting-specific decisions therefore remain unverified and are not silently treated as requirements. The linked SDD template is used for the document outline.

## Revision History

| Name | Date | Reason for Changes | Version |
| --- | --- | --- | --- |
| Project team | 2026-12-03 | Initial project-specific MERN design draft | 0.1 |

## 1. Introduction

### 1.1 Document Purpose

This SDD describes the target architecture, data model, interfaces, and key behaviors for C-Libary, a library lending and administration system. It is intended for product stakeholders, frontend and backend developers, database designers, and operators to align implementation and review unresolved requirements. The design is prescriptive where the repository contains a settled workflow and explicitly provisional where deployment, security policy, or business rules are not established.

### 1.2 Subject Scope

C-Libary supports account registration and approval, catalog browsing, loan requests, librarian approval of borrowing and returns, member and catalog administration, notifications, and audit history. The target implementation uses MongoDB, Express, React, and Node.js (MERN), with a browser client communicating with a server-side REST API. This design includes the application boundary, domain data, API responsibilities, security baseline, and representative workflows. It does not prescribe the final visual design, institutional identity integration, physical book barcode workflow, fine/payment processing, or a hosting vendor; those require stakeholder decisions.

**In scope:** borrower, librarian, vice-principal (PHT), and administrator workflows; book title and copy availability; approval-based loans; account statuses; in-app notifications; audit records; role-based access.

**Out of scope / not evidenced:** e-book delivery, reservations/queues, renewals, fines or payments, external identity provider, email/SMS delivery, analytics exports, and multi-branch inventory.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
| --- | --- |
| Admin (AD) | System administrator responsible for internal accounts, roles, locks, password resets, and audit review. |
| API | Application Programming Interface exposed by the Express service. |
| Borrower | Approved HSSV, CB, NV, or GV account that can request loans. |
| HSSV / CB / NV / GV | Student, staff/cadre, employee, and lecturer borrower categories used in the current project model. Exact institutional translations should be confirmed. |
| MERN | MongoDB, Express, React, and Node.js application stack. |
| PHT | Vice-principal role, including member registration review in the current project rules. |
| SDD | Software Design Description. |
| TT | Librarian role; manages catalog and loan/return decisions. |
| Loan request | A borrower’s request to borrow one book title, pending librarian action. |
| Open loan | A loan in pending-borrow, borrowed, or pending-return status; counts against availability and borrower limits. |

### 1.4 References

| Reference | Owner / version / date | Use |
| --- | --- | --- |
| `PROJECT_STATE.md` | Repository artifact; current checked-in version, date not stated | Informative summary of current mock scope, business rules, and unresolved questions. |
| `src/types.ts`, `src/store/store.tsx`, `src/data/seed.ts` | Repository artifacts; current working tree, date not stated | Informative evidence for domain fields, status values, and demo behavior; not production contracts. |
| [SDD-Template `sdd-template.md`](https://github.com/jam01/SDD-Template/blob/master/sdd-template.md) | jam01; master branch, accessed 2026-12-03 | Informative document structure. |
| `Họp về C-libary.pdf` | User-supplied meeting document; date/author not verified | Intended source of meeting decisions; unreadable in this environment and not used as binding evidence in this draft. |

### 1.5 Document Overview

Section 2 summarizes the architecture and stakeholder viewpoints. Section 3 provides the target design views, including context, components, data, API, interactions, states, deployment, and security. Section 4 records architectural decisions and their status. Appendix A lists decisions that require confirmation; Appendix B maps current mock behavior to the target system and highlights implementation gaps. Update the revision table whenever a decision or contract changes.

## 2. Design Overview

C-Libary is designed as a modular web application with a React single-page client, a stateless Express API on Node.js, and MongoDB as the persistent source of truth. The server owns authorization, validation, business rules, transactions/atomic updates, and audit creation; the browser is an untrusted presentation client. For deployments requiring reliable concurrent availability decisions, the API must use atomic conditional updates or a MongoDB transaction so simultaneous requests cannot over-allocate copies. This is a proposed design; the current mock has no server or database.

### 2.1 Stakeholder Concerns

| Stakeholder | Main concerns | Design response |
| --- | --- | --- |
| Borrowers (HSSV/CB/NV/GV) | Correct availability, clear request status and due dates, privacy of account/loan data | Role-scoped API, borrower-owned records, explicit workflow statuses, notification inbox (3.1, 3.6, 3.7). |
| Librarians (TT) | Accurate inventory, efficient approval, traceable return decisions | Catalog and loan services, atomic availability checks, audit trail (3.2–3.6). |
| PHT | Review member registrations and see relevant member/catalog information | Account review endpoints and narrowly scoped read access (3.2, 3.5). |
| Admin (AD) | Account lifecycle, access governance, traceability | Administrative service, role checks, immutable audit events (3.2, 3.5, 3.9). |
| Developers | Clear boundaries, stable contracts, maintainable modules | Modular monolith, typed client API layer, domain-focused services (3.2–3.4). |
| Operators / institution | Availability, backup, privacy, recovery, deployment safety | Environment separation, monitoring, backups, secret management, and retention policies (3.8–3.9; operational values TBD). |

### 2.2 Selected Viewpoints

This SDD uses context, composition/structure, logical/information, interface, interaction, state dynamics, security, and deployment viewpoints. Concurrency and resource concerns are addressed where they affect inventory consistency and API capacity; detailed sizing awaits expected usage and hosting decisions.

## 3. Design Views

### 3.1 Context View — DV-CTX-001

**Viewpoint:** Context. **Representation:** C4-style context diagram. **Requirements covered:** account, catalog, loan, administration, notification and audit capabilities reflected in the repository’s BRS summary; formal requirement IDs should be linked when the source BRS is available.

```mermaid
flowchart LR
  Borrower[Borrower\nHSSV / CB / NV / GV]
  Librarian[Librarian (TT)]
  PHT[Vice-principal (PHT)]
  Admin[Administrator (AD)]
  System[C-Libary Web System\nReact client + Express API]
  DB[(MongoDB)]
  Borrower -->|register, browse, borrow, return, history| System
  Librarian -->|catalog, loan/return decisions| System
  PHT -->|review member accounts, view catalog| System
  Admin -->|accounts, roles, locks, audit| System
  System <-->|HTTPS JSON API| DB
```

External email, SMS, identity providers, and payment systems are not part of this release design. The system serves in-app notifications only unless an integration is approved later.

### 3.2 Composition and Structure View — DV-CMP-001

**Viewpoint:** Composition / structure. **Representation:** component diagram.

```mermaid
flowchart TB
  subgraph Browser[Browser]
    UI[React application\nrole-aware navigation and views]
    Client[API client\nHTTP, session handling, DTO mapping]
    UI --> Client
  end
  subgraph Server[Node.js process]
    Routes[Express routes/controllers]
    Middleware[Authentication, authorization, validation, error handling]
    Services[Domain services\nAccounts | Catalog | Loans | Notifications | Audit]
    Repos[MongoDB repositories / models]
    Routes --> Middleware --> Services --> Repos
  end
  Client -->|HTTPS / JSON| Routes
  Repos --> DB[(MongoDB)]
```

The initial backend should be a **modular monolith**, not microservices. Modules own their persistence access and expose service methods to other modules. Controllers translate HTTP requests into service calls and responses; they must not contain business rules. The frontend may keep separate borrower, librarian, PHT, and admin feature areas, but authorization is enforced by the API regardless of hidden navigation.

Suggested repository layout:

```text
server/
  src/{app.ts,server.ts}
  modules/{auth,accounts,catalog,loans,notifications,audit}/
    {*.routes.ts, *.controller.ts, *.service.ts, *.model.ts, *.schema.ts}
  middleware/{authenticate,authorize,validate,error-handler}.ts
  shared/{errors,logger,config}.ts
client/ (current React app, visual redesign may be independent)
```

### 3.3 Logical and Information View — DV-DAT-001

**Viewpoint:** Logical / information. **Representation:** logical model and persistence mapping.

```mermaid
erDiagram
  USER ||--o{ LOAN : requests
  BOOK ||--o{ LOAN : referenced_by
  USER ||--o{ NOTIFICATION : receives
  USER ||--o{ AUDIT_EVENT : performs
  USER ||--o{ ACCOUNT_REVIEW : reviewed_by
  USER {
    ObjectId id
    string name
    string phone
    string cccdHash
    string passwordHash
    string role
    string status
    string className
    string department
    date createdAt
  }
  BOOK {
    ObjectId id
    string title
    string type
    string location
    int totalCopies
    bool active
  }
  LOAN {
    ObjectId id
    ObjectId borrowerId
    ObjectId bookId
    string bookTitleSnapshot
    string status
    date requestedAt
    date borrowedAt
    date dueAt
    date returnRequestedAt
    date returnedAt
  }
```

**MongoDB collections (proposed):**

| Collection | Key fields and constraints |
| --- | --- |
| `users` | `name`, `phone`, `cccdHash`, `passwordHash`, `role`, `status`, role-specific profile fields, `avatarRef`, timestamps. Unique index on normalized CCCD hash; never persist plaintext password. Profile and identity fields have restricted read access. |
| `books` | `title`, `type`, `location`, `totalCopies`, `active`, timestamps, optional catalog metadata. `totalCopies` is a non-negative integer. The existing mock models title records and total counts, not individually barcoded copies. |
| `loans` | `borrowerId`, `bookId`, immutable title/location snapshots, requested/borrowed/due/return dates, status, decision actor references and reasons, timestamps. Indexes on borrower/status/date and status/request date. |
| `notifications` | `recipientId`, `type`, safe display text or template parameters, target resource, `readAt`, timestamps. Indexed by recipient and creation time. |
| `auditEvents` | actor ID/role snapshot, action, target type/ID, timestamp, optional reason and correlation ID. Append-only to application roles. Do not copy passwords, session tokens, or full identity documents into logs. |
| `authAttempts` or rate-limit store | Failed sign-in counts and lock expiry; use a shared store in multi-instance deployment. Retention and thresholds configurable. |

Use MongoDB references for primary entities and snapshot fields on loans to preserve historical display after a title is edited. Soft-deactivate catalog records once history references them; permanent deletion is only allowed if no loan history refers to the record or if policy explicitly permits preserving snapshots. Store uploaded identity images in controlled object storage or a protected file service and keep only a storage reference in MongoDB; validate type/size and authorize each retrieval. The current mock embeds demo image data and passwords locally; that is not an acceptable production persistence pattern.

**Core invariants:** (1) only approved, unlocked borrower accounts may request loans; (2) each borrower may have at most two open loans; (3) at most one open loan per borrower and title; (4) no new request when the borrower has an overdue active loan; (5) a title cannot have more open loans than its available copies; (6) due date is calculated at librarian approval as approval date + 7 calendar days, shifted to next workday according to current project assumption; (7) a timely return request does not become late solely because librarian approval occurs later. The seven-day and next-workday details must be confirmed against authoritative business requirements.

### 3.4 Interface View — DV-API-001

**Viewpoint:** Interface. **Representation:** REST API outline. All routes use `/api/v1`, JSON, HTTPS, and authenticated requests except registration and sign-in. Exact field schemas should be published as OpenAPI before client/server integration.

| Method and path | Access | Purpose |
| --- | --- | --- |
| `POST /auth/register` | Public | Create borrower registration in pending status; accept only borrower roles. |
| `POST /auth/login` | Public, rate limited | Verify credentials and issue secure session/token. |
| `POST /auth/logout`, `GET /auth/me` | Authenticated | End session and return current account/profile summary. |
| `PATCH /me/profile`, `PATCH /me/password` | Authenticated | Update allowed profile fields or change password; re-review sensitive profile changes if required. |
| `GET /books` | Authenticated / policy TBD | Search and page through active catalog; return computed availability. |
| `POST /loans` | Approved borrower | Create request after server-side eligibility and availability checks. |
| `GET /loans/me` | Borrower | List own current and historical loan records. |
| `POST /loans/:id/cancel` | Owning borrower, pending only | Cancel an unapproved request. |
| `POST /loans/:id/return-request` | Owning borrower, borrowed only | Request return inspection/acceptance. |
| `GET /staff/loans` | TT | Filter pending borrow, pending return, overdue, and history queues. |
| `POST /staff/loans/:id/approve` | TT | Approve a pending borrow request and set borrow/due dates atomically. |
| `POST /staff/loans/:id/reject` | TT | Reject pending request with required reason. |
| `POST /staff/loans/:id/return/approve` | TT | Confirm returned book, set return time, release availability. |
| `POST /staff/loans/:id/return/reject` | TT | Reject return with required reason and retain active loan. |
| `/staff/books` (GET/POST/PATCH) | TT; PHT read-only | Search and manage catalog titles and copy totals. |
| `/staff/accounts` and `/staff/accounts/:id/review` | PHT and AD for approve/reject per project note | Review member registration and record decision/reason. |
| `/admin/users` and `/admin/users/:id` | AD | Create internal accounts, change roles, lock/unlock, reset password. |
| `GET /notifications`, `PATCH /notifications/:id` | Owner | List and mark own notifications read. |
| `GET /admin/audit-events` | AD, read-only | Search and page through audit records. |

**Contract rules:** Use stable resource IDs, UTC timestamps in ISO-8601, pagination (`limit`, `cursor`), and consistent error bodies such as `{ "error": { "code": "LOAN_LIMIT_REACHED", "message": "...", "details": {} } }`. Validation errors return 400, unauthenticated 401, forbidden 403, missing resource 404, state conflict 409, and unexpected failures 500 with a non-sensitive correlation ID. Do not trust role, user ID, availability, dates, or decision actor supplied by the client. Bulk approvals, if retained, must return per-item outcomes and be all-or-nothing or explicitly partial by contract.

### 3.5 Security and Authorization View — DV-SEC-001

**Viewpoint:** Security / interface. Authentication and role authorization are server-side concerns. A React route guard improves navigation but is not a security boundary.

| Capability | Borrower | TT | PHT | AD |
| --- | --- | --- | --- | --- |
| Browse active catalog | Yes | Yes | Read only | Policy to confirm |
| Create/cancel own loan and request own return | Yes, if approved/unlocked and eligible | No | No | No |
| Approve/reject borrow and return | No | Yes | No | No |
| Create/edit catalog | No | Yes | No | No |
| Review borrower registration | No | No | Yes; AD also allowed per `PROJECT_STATE.md` decision | Yes |
| View/manage member profiles | Own profile | Read per work need | Review/read | Administrative need only |
| Change roles, lock accounts, reset passwords | No | No | No | Yes |
| Read audit log | No | No | No | Yes, read only |

Password storage must use a current adaptive password hash (Argon2id or bcrypt with reviewed parameters); session credentials must be protected with secure, HttpOnly, SameSite cookies and CSRF defenses, or an approved equivalent. Enforce TLS, input validation, output encoding, least privilege, secret management, request size limits, login throttling, and safe error responses. The mock’s five-failure, 15-minute lock rule is a candidate requirement, not a validated production policy. Minimize exposure of CCCD and profile images, mask sensitive identifiers in ordinary views, and define consent, retention, deletion, backup access, and incident response with the institution before launch.

### 3.6 Interaction View — DV-SEQ-001

**Viewpoint:** Interaction. **Representation:** loan request and approval sequence.

```mermaid
sequenceDiagram
  actor B as Borrower
  participant R as React client
  participant A as Express API
  participant L as Loan service
  participant M as MongoDB
  participant T as Librarian
  B->>R: Submit request for book
  R->>A: POST /api/v1/loans
  A->>L: createRequest(user, book)
  L->>M: Check account, open loans, overdue, available copies
  alt Eligible and copy available
    L->>M: Atomically create pending loan / reserve capacity
    L->>M: Create librarian notification and audit event
    A-->>R: 201 Pending request
  else Ineligible, unavailable, or conflicting request
    A-->>R: 409 with stable error code
  end
  T->>A: Approve pending request
  A->>L: approveRequest(actor, loan)
  L->>M: Conditional transition + set borrow/due dates + audit + notify
  A-->>T: Updated loan
  R-->>B: Show confirmed dates/status on next refresh
```

The persistence operation should ensure that a concurrent request cannot consume the same last copy. One suitable approach is a transaction that verifies and updates a per-title reserved/open count before creating the loan; another is an atomic conditional update against a stored availability counter. Select and document one implementation before coding. For a rejected or canceled pending request, capacity is released. Return capacity is released only when TT confirms the physical return.

### 3.7 State Dynamics View — DV-STATE-001

**Viewpoint:** State dynamics. **Representation:** state transitions.

```mermaid
stateDiagram-v2
  [*] --> PendingBorrow: borrower requests
  PendingBorrow --> Borrowed: TT approves
  PendingBorrow --> BorrowRejected: TT rejects
  PendingBorrow --> Cancelled: borrower cancels
  Borrowed --> PendingReturn: borrower requests return
  PendingReturn --> Returned: TT confirms return
  PendingReturn --> Borrowed: TT rejects return
  BorrowRejected --> [*]
  Cancelled --> [*]
  Returned --> [*]
```

Account states are `Pending`, `Approved`, `Rejected`, and `Locked` in the current mock vocabulary (production API should use stable machine values). Registration creates `Pending`; PHT or AD approval enables borrower actions; rejection requires a reason and may be resubmitted after correction; locking is an AD action and blocks sign-in and borrowing. Exact interaction between lock state and other account status should be represented separately in the production model so locking does not erase approval history.

Loan transitions must be enforced by the service with optimistic concurrency/version checks. Invalid transitions return 409 and create no partial notification or audit side effects. Approve/reject operations record the acting staff account and timestamp; rejection reasons are mandatory. The mock allows title deletion under constraints; production should prefer deactivation to preserve references.

### 3.8 Deployment and Operations View — DV-DEP-001

**Viewpoint:** Deployment / physical. **Representation:** logical deployment topology; provider is undecided.

```mermaid
flowchart LR
  User[User browser] -->|HTTPS| CDN[Static frontend hosting / CDN]
  CDN --> UI[React build assets]
  User -->|HTTPS /api| LB[Reverse proxy or platform ingress]
  LB --> API1[Node / Express instance]
  LB -. scale out .-> API2[Optional second instance]
  API1 --> DB[(MongoDB replica set / managed cluster)]
  API2 --> DB
  API1 --> Store[(Protected object storage for profile images)]
```

Development, staging, and production must use separate credentials and data. Production must not contain demo accounts or seeded personal-looking data. Configuration and secrets are supplied through the deployment environment/secret manager, never committed to the repository. Define TLS termination, database network policy, backups with restore checks, health/readiness endpoints, structured logs, metrics, alerting, migration/index management, and rollback before production release. Hosting provider, backup retention, recovery objectives, domain, and scale targets remain open.

### 3.9 Quality Attributes and Resource View — DV-QA-001

| Concern | Design target / action |
| --- | --- |
| Data integrity | Server-enforced invariants, unique indexes, conditional state transitions, transactional/atomic capacity accounting. |
| Privacy and security | Least privilege, password hashing, protected identity images, minimized personal-data logging, documented retention and consent. |
| Availability and recovery | Managed/redundant MongoDB where available; scheduled backups and periodic restore verification. Numeric SLO/RPO/RTO are TBD. |
| Performance | Page all list endpoints; index common status, borrower, title, and timestamp filters; measure against expected concurrent use before setting numeric targets. |
| Maintainability | Modular monolith, typed request/response contracts, centralized validation and errors, migrations/index scripts, documented decisions. |
| Accessibility and responsiveness | Product UI should support keyboard use, readable contrast, semantic forms, and narrow screens; current mock responsive status is unverified. |
| Observability | Correlation IDs and structured operational logs; audit events are separate business records and cannot contain credentials/secrets. |

## 4. Decisions

### ADR-001 — MERN modular monolith

- **Context:** The requested target is MERN and the repository currently contains only a React mock.
- **Options:** (1) MERN modular monolith; (2) split frontend/backend services; (3) retain local-only browser state.
- **Outcome:** Proposed option 1. It supplies a real API and persistent data boundary while keeping the initial system straightforward to deploy and maintain. The browser-only mock is not sufficient as the target product.
- **Status:** Proposed; confirm with project owners.

### ADR-002 — Server is authoritative for business rules

- **Context:** Client-side checks can be bypassed and availability is shared by concurrent users.
- **Options:** (1) enforce rules in React; (2) enforce in API services and persistence operations.
- **Outcome:** Option 2. Client checks are usability hints only; API and database operations enforce eligibility, authorization, state transitions, and copy availability.
- **Status:** Proposed.

### ADR-003 — Modular monolith before service split

- **Context:** The domain has related account, catalog, loan, notification, and audit workflows, and no scale requirement is available.
- **Options:** (1) modular monolith; (2) microservices.
- **Outcome:** Option 1 to avoid distributed transactions and operational overhead while preserving module boundaries for future extraction.
- **Status:** Proposed.

### ADR-004 — Preserve history with deactivation and snapshots

- **Context:** Loans refer to books and member accounts over time; edits or deletion must not rewrite past records.
- **Options:** (1) hard-delete related data; (2) retain references and snapshot key display fields, deactivate catalog entries.
- **Outcome:** Option 2 to preserve traceability and historical display.
- **Status:** Proposed; confirm retention/deletion policy.

### ADR-005 — In-app notifications for first release

- **Context:** Repository notes record in-app notification behavior; no external notification integration is defined.
- **Options:** (1) in-app only; (2) add email/SMS integrations.
- **Outcome:** Option 1 for initial design; keep notification creation behind a module boundary for later channels.
- **Status:** In-app only is the current project assumption; external channels require approval.

## 5. Appendixes

### Appendix A — Open Decisions and Assumptions

| ID | Question / assumption | Current basis | Required resolution |
| --- | --- | --- | --- |
| OQ-01 | What does the meeting PDF decide about scope, roles, workflow, and stack? | PDF could not be extracted here. | Review the meeting document with project owners and update this SDD. |
| OQ-02 | Confirm loan period: seven days from librarian approval, adjusted to next workday. | `PROJECT_STATE.md` identifies this as an assumption/BA proposal. | Product owner / library policy. |
| OQ-03 | Confirm maximum two open loans, overdue blocking, duplicate title restriction, and availability rules. | Implemented in current mock logic. | Confirm against authoritative BRS and policy. |
| OQ-04 | Is member registration approval allowed to both PHT and AD? | Repository says both were decided by user. | Confirm with meeting notes; model approval permission accordingly. |
| OQ-05 | Is account lock limited to AD? | Repository notes BRS assigns it to AD despite a conflicting mock screen. | Confirm and retain least-privilege policy. |
| OQ-06 | What does HSSV/CB/NV/GV mean in the organization, and which profile fields are required? | Current code provides role labels and class/department fields. | Institutional owner. |
| OQ-07 | Are physical copies individually tracked, or is count per title enough? | Mock tracks total copy count only. | Librarian / product owner; determines schema and checkout workflow. |
| OQ-08 | What are the deployment provider, domain, expected traffic, budget, backup retention, RPO/RTO? | Not present in inspected repository. | Operations owner. |
| OQ-09 | Confirm CCCD, photo, consent, data retention, password, lockout and account recovery policies. | Mock behavior is demonstrative only. | Security/privacy owner and institution. |
| OQ-10 | Are rejection reason minimum lengths, bulk approvals, and profile resubmission rules still required? | Mock captures some of these; authoritative BRS unavailable. | Product owner. |

### Appendix B — Mock Frontend to Target Design

| Current artifact behavior | Target interpretation |
| --- | --- |
| React 18, TypeScript, Vite, React Router | Can inform client implementation technology; not a product UI specification. |
| `StoreProvider` with seeded arrays and `localStorage` | Replace with API client and server persistence; local state may cache presentation data only. |
| Demo account chooser, reset button, simulated date | Demo/testing utilities only; must not appear in production. Use controlled test fixtures and server clock in production. |
| Role-specific routes/screens | Candidate capability grouping; redesign UI based on product research and approved workflows. API still authorizes every operation. |
| Data types in `src/types.ts` | Starting domain vocabulary; refine into API DTOs and database models with stable machine enums and privacy safeguards. |
| Client-side validation and workflow checks | Keep helpful feedback, but duplicate authoritative validation and rules in backend services. |

### Appendix C — Suggested Build Sequence

1. Confirm meeting decisions and requirements, especially business rules and privacy obligations.
2. Publish OpenAPI request/response schemas and establish server/client workspace boundaries.
3. Implement authentication, account roles/statuses, MongoDB indexes, and audit foundation.
4. Implement catalog and loan state transitions with concurrency-safe availability checks.
5. Integrate notifications and replace mock store operations with API calls.
6. Design the product frontend separately from the demo UI; migrate workflows incrementally.
7. Set up staging/production operations, data protection, monitoring, backup/restore, and acceptance criteria.
