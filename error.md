# app-sidebar.tsx — Known Issues (Prototype Phase)

This document tracks intentional shortcuts taken in `app-sidebar.tsx`
during the prototype phase. These MUST be addressed before production.

---

## File
- `components/layout/app-sidebar.tsx`

---

## Known Issues

### 1. Accessibility (A11y) violations in SidebarGroup

**Current state**
- SidebarGroup interaction is not fully compliant with a11y standards.
- Non-interactive elements may temporarily handle click events.
- Biome / ESLint a11y rules may be ignored or violated.

**Why this was done**
- To unblock prototype velocity and validate layout/UX behavior first.

**Required fix before production**
- `<li>` must remain structural only.
- All interactive behavior must move to a `<button>`.
- Remove any `role="button"` on non-interactive elements.
- Ensure full keyboard support (Tab, Enter, Space).
- Ensure correct ARIA usage (`aria-expanded`, `aria-controls`).

---

### 2. SidebarGroup spacing / visual polish issues

**Current symptoms**
- Extra spacing between:
  - icon
  - label
  - chevron
- Nested SidebarItem elements inside SidebarGroup may visually appear duplicated.

**Root cause**
- Stacked margins (`my-*`) on nested `<li>` elements.
- Use of `flex-1` on labels pushing chevrons too far.

**Required fix before production**
- Only top-level sidebar items/groups should control vertical spacing.
- Nested items should not apply margins.
- Remove `flex-1` from group label.
- Control spacing explicitly with `ml-*`.

---

### 3. Sidebar behavior is functionally correct

**Confirmed working**
- Sidebar width is fixed.
- Sidebar collapse does not cause layout shift.
- SidebarGroup collapses when sidebar collapses.
- Logic/state behavior is stable.

Remaining work is **polish only**, not architectural.

---

## Status Summary

- ✅ State logic: correct
- ✅ Layout behavior: correct
- ⚠️ Accessibility: deferred
- ⚠️ Visual spacing: deferred
- 🚫 Not production-ready

---

## Action

This file exists to ensure these issues are not forgotten.
Do NOT remove without addressing all TODOs above.
