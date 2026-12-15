# Security & OWASP checklist

Report via GitHub Security Advisories. Static site: no backend, no user data, no secrets.

| OWASP 2021 | Control |
|---|---|
| A03 XSS | No `innerHTML` with user data anywhere; toast/form messages use `textContent`. Showcase demo inputs never render as HTML. |
| A05 Misconfiguration | CSP in `vercel.json` (`default-src 'self'`, inline style/script only where the static demo needs it), nosniff, frame DENY, referrer policy. |
| A06 Components | Zero runtime dependencies (nothing to patch); dev-only Node built-ins for tests. Dependabot watches actions/npm metadata. |
| Accessibility (A11y-as-security-adjacent) | Focus-visible rings, aria attributes, keyboard operability, reduced-motion support — see AUDIT.md. |
| Privacy | No analytics, no cookies, no network calls from the page itself. |
