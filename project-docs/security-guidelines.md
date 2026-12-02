# Security Guidelines

## 1. Current Architecture Scope

The project is currently conceived as a **frontend-first static / islands architecture**. 

Because Phase 1 excludes a custom backend server, database, user authentication system, and administrative portals, the security profile focuses on client-side hygiene, supply-chain integrity, and deployment safeguards.

---

## 2. Baseline Frontend Security Standards (Confirmed)

1. **Zero Secret Exposure:**
   - Never embed secret keys, service account credentials, passwords, or private environment variables into client-side bundles or repository code.
   - All client-side environment variables (if any) must be strictly non-sensitive and prefixed appropriately (e.g., `PUBLIC_`).
2. **Repository & Git Hygiene:**
   - Enforce a strict `.gitignore` covering `.env`, `.env.local`, `.env.production`, `node_modules/`, and temporary build artifacts.
   - Never commit sensitive institutional files or confidential operational data to version control.
3. **Form & Input Handling (Client-Side):**
   - If contact, feedback, or inquiry forms are introduced, implement strict input sanitization, length boundaries, and type validation before any submission attempt.
   - Guard against Cross-Site Scripting (XSS) by avoiding unchecked `set:html` or `dangerouslySetInnerHTML` directives.
4. **Dependency & Supply Chain Integrity:**
   - Maintain a minimal dependency graph. Never install packages without a specific, approved functional requirement.
   - Avoid unvetted third-party JavaScript tracking scripts, CDNs, or widgets that could introduce supply-chain vulnerabilities or degrade user privacy.
5. **Transport Security (Production):**
   - Enforce HTTPS across all pages and assets.
   - Configure HTTP Strict Transport Security (HSTS) headers at the hosting/CDN level upon deployment.

---

## 3. Future Backend & CMS Security Requirements (Pending / Future Phase)

The following areas are **not part of Phase 1** and will be formally architected only if and when backend services or authentication systems are approved:

- [Pending] User Authentication, Role-Based Access Control (RBAC), and session management.
- [Pending] Server-side request validation and rate limiting (preventing form spam and DoS).
- [Pending] Cross-Origin Resource Sharing (CORS) and CSRF protection on API endpoints.
- [Pending] Database query parameterization, injection prevention, and encryption at rest.
- [Pending] Headless CMS API access token rotation and webhook signature validation.

> [!NOTE]
> Detailed backend security architecture will be authored when a backend or CMS integration is explicitly requested and approved.
