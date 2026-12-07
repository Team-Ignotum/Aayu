# Aayu Design System Guidelines

**Document:** Frontend Design Standards and Governance  
**Project:** Aayu — Healthcare Predictive Intelligence Platform  
**Status:** Official Development Guideline  
**Applies to:** All Frontend Developers and UI Contributors  
**Version:** 1.0

---

## 1. Purpose

The purpose of this document is to establish a consistent visual and interaction standard across the Aayu platform.

Aayu is developed through multiple independent modules and development teams. Without a centralized design standard, individual developers may introduce different colors, typography, spacing systems, components and interaction patterns.

This guideline ensures that all frontend modules follow the same visual language and user experience principles.

All frontend developers must follow these guidelines when developing or modifying the Aayu user interface.

## 2. Design System Authority

The centralized Aayu Design System is the single source of truth for frontend styling and component design.

The following resources are authoritative:

| Resource | Responsibility |
|---|---|
| `src/app/globals.css` | Global design tokens and theme variables |
| `src/components/ui/` | Shared UI component implementations |
| `/design-system` | Visual design-system reference |
| `src/app/layout.tsx` | Root typography and application configuration |
| This document | Development rules and governance |

Developers must not introduce independent design systems within individual modules.

Any proposed changes to the centralized design system must be reviewed before implementation.

## 3. Color System

All frontend colors must come from the approved Aayu color palette.

### 3.1 Brand Colors

| Token | Hex | Purpose |
|---|---|---|
| Navy | `#10243A` | Primary navigation and brand surfaces |
| Navy Secondary | `#183B56` | Secondary navy surfaces |
| Primary | `#2563EB` | Primary actions and interactive elements |
| Primary Hover | `#1D4ED8` | Primary hover state |
| Primary Soft | `#EFF6FF` | Selected and supporting backgrounds |

### 3.2 Workspace Colors

| Token | Hex | Purpose |
|---|---|---|
| Main Background | `#F4F7FB` | Application workspace background |
| Surface | `#FFFFFF` | Cards, dialogs and panels |
| Surface Secondary | `#F8FAFC` | Secondary surfaces |
| Ink | `#1E293B` | Primary text |
| Ink Secondary | `#475569` | Supporting text |
| Ink Muted | `#64748B` | Helper text and metadata |
| Border Subtle | `#E2E8F0` | Standard component borders |

### 3.3 Module Identity Colors

Each Aayu module has a predefined accent color.

| Module | Color | Hex |
|---|---|---|
| Conventional ML | Blue | `#2563EB` |
| Patient Graph / GNN | Purple | `#7C3AED` |
| AI Assistant | Teal | `#0D9488` |
| Research Experiments | Amber | `#D97706` |

These colors identify modules and must not be replaced with independently selected colors.

### 3.4 Semantic Colors

| State | Color | Hex |
|---|---|---|
| Success | Green | `#16A34A` |
| Warning | Amber | `#D97706` |
| Error | Red | `#DC2626` |
| Information | Blue | `#0284C7` |

Use the corresponding approved soft backgrounds and foreground tokens for semantic status indicators.

### 3.5 Color Restrictions

Developers must:

- Use approved semantic and design tokens.
- Use module-specific colors only for their intended modules.
- Maintain consistent foreground and background combinations.
- Use semantic colors for their intended status meanings.

Developers must not:

- Introduce arbitrary hexadecimal colors.
- Create alternative global color palettes.
- Override global color tokens inside individual modules.
- Introduce independent dark or light themes without approval.
- Use module colors interchangeably.

**Approved example:**

```tsx
<div className="bg-surface text-ink border-border-subtle">
  Patient Overview
</div>
```

**Not approved:**

```tsx
<div className="bg-[#123456] text-[#333333]">
  Patient Overview
</div>
```

## 4. Typography

Aayu uses two approved font families.

### 4.1 Primary Typeface

**Inter**

Used for:

- Page headings
- Section headings
- Body text
- Form labels
- Navigation
- Tables
- Buttons
- General interface content

### 4.2 Monospace Typeface

**JetBrains Mono**

Used for:

- Experiment identifiers
- Synthetic patient references
- Technical identifiers
- Model configuration keys
- Code-related values

### 4.3 Typography Scale

| Style | Size / Line Height | Weight |
|---|---|---|
| Metric Large | 32px / 38px | 600 |
| Page Title | 28px / 34px | 600 |
| Section Title | 18px / 26px | 600 |
| Card Title | 15px / 22px | 600 |
| Body | 14px / 20px | 400 |
| Body Medium | 14px / 20px | 500 |
| Table Text | 13px / 18px | 400 |
| Label | 13px / 18px | 500 |
| Helper | 12px / 16px | 400 |
| Technical Identifier | 12px / 16px | 500 |

Developers must not introduce additional font families or arbitrary typography systems without approval.

## 5. Spacing and Layout

### 5.1 Approved Spacing Scale

Aayu follows a 4px-based spacing system.

Approved values:

`4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px`

Developers should use the approved spacing scale when defining:

- Component padding
- Layout gaps
- Section spacing
- Form spacing
- Card spacing
- Navigation spacing

### 5.2 Border Radius

| Size | Value |
|---|---|
| Small | 4px |
| Default | 6px |
| Medium | 8px |
| Large | 10px |
| Extra Large | 12px |
| Full | 9999px |

### 5.3 Elevation

Approved shadows:

**Cards**

`0 1px 2px rgba(16, 36, 58, 0.04)`

**Dialogs, popovers and overlays**

`0 8px 24px rgba(16, 36, 58, 0.08)`

Avoid excessive shadows, unnecessary gradients and decorative effects.

Glassmorphism is not part of the Aayu visual language.

## 6. Shared UI Components

Developers must prioritize reusable components from:

`src/components/ui/`

### 6.1 Approved Components

| Component | File |
|---|---|
| Button | `button.tsx` |
| Input | `input.tsx` |
| Label | `label.tsx` |
| Textarea | `textarea.tsx` |
| Select | `select.tsx` |
| Badge | `badge.tsx` |
| Card | `card.tsx` |
| Dialog | `dialog.tsx` |
| Tooltip | `tooltip.tsx` |

### 6.2 Component Usage

Developers should import and reuse the shared components.

Example:

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function Example() {
  return (
    <Card>
      <CardContent>
        <Button>Run Prediction</Button>
      </CardContent>
    </Card>
  );
}
```

### 6.3 Component Restrictions

Developers must not:

- Recreate an existing shared component unnecessarily.
- Introduce a competing button, card or input implementation.
- Modify shared component styling to satisfy only one module.
- Change component variants without considering other modules.
- Duplicate shared component implementations inside feature folders.

When an existing component does not support a required use case, developers should propose an extension to the shared component rather than introducing an unrelated implementation.

New shared components must be reviewed before becoming part of the design system.

## 7. Application Layout Standards

The main application shell follows the approved desktop reference dimensions.

| Element | Dimension |
|---|---|
| Expanded Sidebar | 248px |
| Collapsed Sidebar | 68px |
| Top Header | 60px |
| Optional AI Panel | 380px |

### Responsive Behavior

**Desktop**
- Maintain the standard sidebar and header dimensions.
- Preserve consistent workspace spacing.
- Support the optional AI assistant panel.

**Collapsed Navigation**
- Sidebar must reduce to 68px.
- Navigation access must remain available.

**Mobile**
- Sidebar must become a drawer.
- Metric layouts must stack appropriately.
- Tables must support horizontal scrolling.
- Forms must remain usable on smaller screens.

Individual modules must not introduce incompatible application-shell layouts.

## 8. Interaction and Motion

Aayu uses restrained interface transitions.

| Interaction | Duration |
|---|---|
| State Transition | 120ms |
| Enter Animation | 200ms |
| Exit Animation | 150ms |

Use the approved easing functions:

- State: `ease-out`
- Enter: `cubic-bezier(0.2, 0, 0, 1)`
- Exit: `cubic-bezier(0.3, 0, 1, 1)`

Interactive components must provide appropriate:

- Hover states
- Focus states
- Disabled states
- Loading states where applicable
- Validation feedback

Avoid unnecessary animation and distracting visual effects.

## 9. Accessibility and Usability

All frontend developers are responsible for maintaining accessible interfaces.

Requirements:

- Use semantic HTML elements.
- Provide accessible labels for form controls.
- Maintain keyboard navigation.
- Provide visible focus indicators.
- Use appropriate ARIA attributes when necessary.
- Ensure dialogs and menus support keyboard interaction.
- Do not communicate status through color alone.
- Maintain readable text and sufficient contrast.
- Provide meaningful loading, empty and error states.

Accessibility must be considered during implementation rather than added after development.

## 10. Healthcare Interface Principles

Aayu is a healthcare predictive intelligence platform. Its interface must communicate information responsibly.

Developers must:

- Clearly distinguish predictions from confirmed clinical diagnoses.
- Identify synthetic demonstration data.
- Present model outputs without implying autonomous medical decisions.
- Use consistent labels for prediction results and confidence values.
- Avoid misleading performance representations.
- Provide appropriate explanatory context for ML and GNN results.

The interface should support healthcare professionals without presenting predictive outputs as definitive medical conclusions.

## 11. Theme and Styling Restrictions

The following practices are prohibited without prior approval:

1. Introducing independent module-level color palettes.
2. Creating alternative global typography configurations.
3. Adding independent theme providers.
4. Introducing unauthorized dark or light modes.
5. Using arbitrary colors in standard interface components.
6. Duplicating existing shared UI components.
7. Overriding global design tokens within individual modules.
8. Creating inconsistent spacing and border-radius systems.
9. Introducing unnecessary global CSS overrides.

### Exceptions

Custom styling may be necessary for:

- Data visualizations and charts.
- Graph nodes and edges.
- Scientific plots.
- Specialized ML visualizations.
- Third-party integrations.
- Unique interactions not supported by the existing components.

Exceptions must remain scoped to the relevant feature and must not alter the global design system.

When a new reusable design pattern is required, developers must propose it for design-system review.

## 12. Pull Request Compliance

Every frontend Pull Request must satisfy the following checklist.

### Design System Compliance

- [ ] Uses approved Aayu color tokens.
- [ ] Uses Inter and JetBrains Mono appropriately.
- [ ] Follows the approved typography scale.
- [ ] Follows the approved spacing scale.
- [ ] Uses approved border-radius and elevation values.
- [ ] Reuses shared UI components where applicable.
- [ ] Does not introduce unauthorized themes or palettes.
- [ ] Does not duplicate existing shared components.
- [ ] Maintains responsive behavior.
- [ ] Includes appropriate interaction and accessibility states.

### Technical Validation

- [ ] TypeScript checks pass.
- [ ] ESLint checks pass.
- [ ] Production build succeeds.
- [ ] No unrelated global styles have been introduced.
- [ ] No unintended regressions have been introduced.

### Review Requirements

- [ ] Design-system changes are identified in the PR description.
- [ ] Exceptions are documented and justified.
- [ ] UI changes include screenshots when appropriate.
- [ ] Required reviewers have approved the changes.

## 13. Design System Change Management

The centralized design system must evolve through a controlled process.

Developers who identify a missing component, token or design pattern should:

1. Identify the existing limitation.
2. Explain the proposed change.
3. Identify which modules may be affected.
4. Provide an implementation proposal.
5. Obtain approval before modifying shared design-system resources.
6. Update this guideline when an approved change affects the documented standards.

Changes to shared components must be evaluated for backward compatibility.

A change intended for one module must not unintentionally alter the appearance or behavior of other modules.

## 14. Developer Responsibility

Every frontend developer is responsible for understanding and following this guideline.

Team leads and reviewers are responsible for ensuring that submitted implementations follow the approved standards.

Automated checks may be introduced through GitHub Actions to detect common violations. Passing automated checks does not replace design review or Pull Request approval.

Repeated violations should be addressed during code review before merging.

## 15. Official Design Reference

The Aayu Design System preview is available at:

`/design-system`

The page provides a visual reference for:

- Colors
- Typography
- Components
- Foundations
- Layout

Developers should consult this reference before implementing new UI elements.

---

**Final Policy**

All frontend contributions to Aayu must follow the centralized Aayu Design System.

Consistency across modules is a shared engineering responsibility. Individual feature requirements do not authorize independent design systems or unauthorized changes to the platform's visual language.

**Aayu — One Platform. One Design System. Consistent Experience.**