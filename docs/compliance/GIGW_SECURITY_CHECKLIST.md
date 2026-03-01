# GIGW and Security Checklist (Implementation Status)

Last updated: March 1, 2026

This checklist documents controls implemented in this repository. It is an engineering baseline and not a formal external certification report.

## 1. Core Public Portal Requirements

- [x] Human-readable sitemap page: `/sitemap-page`
- [x] XML sitemap: `/sitemap.xml`
- [x] Robots file: `/robots.txt`
- [x] Privacy policy page: `/privacy`
- [x] Terms and conditions page: `/terms`
- [x] Accessibility statement page: `/accessibility`
- [x] Contact channel publicly visible

## 2. Metadata and Discoverability

- [x] Canonical metadata on pages (via shared metadata builder)
- [x] Open Graph metadata baseline
- [x] Sitemap includes navigation + policy routes
- [x] Robots file points to sitemap URL from configured site origin

## 3. HTTP Security Headers (App Layer)

Configured in `next.config.ts`:

- [x] `Content-Security-Policy`
- [x] `Referrer-Policy`
- [x] `X-Content-Type-Options`
- [x] `X-Frame-Options`
- [x] `Permissions-Policy`
- [x] `Cross-Origin-Opener-Policy`
- [x] `Cross-Origin-Resource-Policy`
- [x] `X-Permitted-Cross-Domain-Policies`
- [x] `Origin-Agent-Cluster`
- [x] `X-DNS-Prefetch-Control`
- [x] `Strict-Transport-Security` (production mode)
- [x] `X-Powered-By` disabled

## 4. Accessibility Baseline

- [x] Skip-to-content link
- [x] Keyboard-accessible navigation and menu close behavior
- [x] Focus-visible styles
- [x] Landmark and heading structure checks in smoke validation
- [x] Accessibility statement page with feedback contact

## 5. Vulnerability Reporting

- [x] `/.well-known/security.txt` published in `public/.well-known/security.txt`

## 6. Automated Validation

- [x] `npm run lint`
- [x] `npm run build`
- [x] `npm run test:smoke` route and metadata checks
- [x] Smoke checks include security header assertions

## 7. Items Outside App Code (Operational Controls)

These must be handled in hosting/infrastructure and governance processes:

- [ ] WAF and DDoS protection
- [ ] TLS certificate lifecycle management and HTTPS enforcement at edge
- [ ] Centralized log retention and SIEM monitoring
- [ ] SAST/DAST and dependency scanning in CI/CD
- [ ] Periodic third-party security audit / VAPT
- [ ] Backup, disaster recovery and incident response runbooks
- [ ] Formal content approval workflow and publishing governance

## References

- STQC portal (GIGW resources): https://guidelines.stqc.gov.in/
- MeitY digital governance context: https://www.meity.gov.in/
