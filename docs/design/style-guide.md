# Todo App - Design System & Style Guide

## Table of Contents
1. [Design Philosophy](#design-philosophy)
2. [Visual Identity](#visual-identity)
3. [Color System](#color-system)
4. [Typography](#typography)
5. [Spacing & Layout](#spacing--layout)
6. [Components](#components)
7. [Iconography](#iconography)
8. [Motion & Animation](#motion--animation)
9. [Accessibility Standards](#accessibility-standards)
10. [Implementation Guidelines](#implementation-guidelines)

## Design Philosophy

### Core Principles
1. **Simplicity First**: Clean, uncluttered interfaces that reduce cognitive load
2. **Mobile-First**: Optimized for thumb navigation and small screens
3. **Accessibility**: Inclusive design that works for everyone
4. **Performance**: Fast, responsive interactions that feel immediate
5. **Consistency**: Predictable UI patterns and behaviors

### Design Values
- **Clarity**: Information hierarchy is clear and intuitive
- **Efficiency**: User can complete tasks with minimal friction
- **Delight**: Micro-interactions provide positive feedback
- **Trust**: Reliable, stable interface that users can depend on

## Visual Identity

### Brand Attributes
- **Professional**: Clean, modern aesthetic suitable for work environments
- **Approachable**: Friendly and welcoming to all skill levels
- **Efficient**: Focused on productivity and task completion
- **Reliable**: Stable, trustworthy interface design

### Voice & Tone
- **Clear**: Direct, concise communication
- **Encouraging**: Positive language that motivates action
- **Helpful**: Contextual guidance without being intrusive
- **Human**: Personal but professional tone

## Color System

### Primary Palette
```css
--blue-50: #eff6ff;   /* Light backgrounds, subtle highlights */
--blue-100: #dbeafe;  /* Hover states, light accents */
--blue-500: #3b82f6;  /* Secondary actions, links */
--blue-600: #2563eb;  /* Primary actions, focus states */
--blue-700: #1d4ed8;  /* Active states, pressed buttons */
```

### Semantic Colors
```css
/* Success - Task completion, positive feedback */
--green-50: #f0fdf4;
--green-500: #22c55e;
--green-600: #16a34a;

/* Warning - Due dates, alerts */
--yellow-50: #fefce8;
--yellow-500: #eab308;
--yellow-600: #ca8a04;

/* Error - Destructive actions, validation errors */
--red-50: #fef2f2;
--red-500: #ef4444;
--red-600: #dc2626;
```

### Neutral Palette
```css
--white: #ffffff;      /* Main backgrounds */
--gray-50: #f9fafb;    /* Subtle backgrounds, disabled states */
--gray-100: #f3f4f6;   /* Card backgrounds, hover states */
--gray-200: #e5e7eb;   /* Borders, dividers */
--gray-300: #d1d5db;   /* Inactive elements, placeholders */
--gray-400: #9ca3af;   /* Secondary text, icons */
--gray-500: #6b7280;   /* Body text */
--gray-600: #4b5563;   /* Headings, emphasized text */
--gray-900: #111827;   /* Primary text, high emphasis */
```

### Usage Guidelines
- **Primary Blue**: Main actions, links, progress indicators
- **Success Green**: Completed tasks, success messages, positive feedback
- **Warning Yellow**: Due dates, caution states, attention-needed items
- **Error Red**: Delete actions, error states, destructive operations
- **Neutrals**: Text, backgrounds, borders, and general UI elements

## Typography

### Font Stack
```css
font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
             "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans",
             sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
```

### Type Scale
```css
/* Display - Page titles, major headings */
.text-display {
  font-size: 1.875rem; /* 30px */
  line-height: 2.25rem; /* 36px */
  font-weight: 700;
  letter-spacing: -0.025em;
}

/* Heading - Section headings, modal titles */
.text-heading {
  font-size: 1.25rem; /* 20px */
  line-height: 1.75rem; /* 28px */
  font-weight: 600;
  letter-spacing: -0.025em;
}

/* Subheading - Card titles, form labels */
.text-subheading {
  font-size: 1rem; /* 16px */
  line-height: 1.5rem; /* 24px */
  font-weight: 600;
  letter-spacing: 0;
}

/* Body - Main content text */
.text-body {
  font-size: 1rem; /* 16px */
  line-height: 1.5rem; /* 24px */
  font-weight: 400;
  letter-spacing: 0;
}

/* Caption - Metadata, timestamps, help text */
.text-caption {
  font-size: 0.875rem; /* 14px */
  line-height: 1.25rem; /* 20px */
  font-weight: 400;
  letter-spacing: 0;
}

/* Small - Fine print, legal text */
.text-small {
  font-size: 0.75rem; /* 12px */
  line-height: 1rem; /* 16px */
  font-weight: 400;
  letter-spacing: 0;
}
```

### Text Colors
- **Primary**: `text-gray-900` - Main headings and emphasized text
- **Secondary**: `text-gray-600` - Body text and secondary content
- **Muted**: `text-gray-400` - Timestamps, metadata, placeholders
- **Inverse**: `text-white` - Text on dark backgrounds
- **Error**: `text-red-600` - Error messages and destructive actions
- **Success**: `text-green-600` - Success messages and completed states

## Spacing & Layout

### Spacing Scale (4px base unit)
```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
```

### Layout Principles
- **Consistent Rhythm**: Use 4px base unit for all spacing
- **Visual Hierarchy**: More space around important elements
- **Breathing Room**: Adequate whitespace for comfortable reading
- **Alignment**: Elements align to invisible grid system

### Responsive Breakpoints
```css
/* Mobile First Approach */
--breakpoint-sm: 640px;   /* Tablet portrait */
--breakpoint-md: 768px;   /* Tablet landscape */
--breakpoint-lg: 1024px;  /* Desktop */
--breakpoint-xl: 1280px;  /* Large desktop */
--breakpoint-2xl: 1536px; /* Extra large */
```

### Container System
```css
.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem; /* 16px */
  padding-right: 1rem;
}

@media (min-width: 640px) {
  .container { padding-left: 1.5rem; padding-right: 1.5rem; }
}

@media (min-width: 1024px) {
  .container { max-width: 64rem; } /* 1024px */
}
```

## Components

### Button System

#### Primary Button
- **Use**: Main actions, form submissions, primary CTAs
- **Style**: Blue background, white text, subtle shadow
- **States**: Default, hover, active, disabled, loading

#### Secondary Button
- **Use**: Secondary actions, cancel operations
- **Style**: Gray background, dark text, border
- **States**: Default, hover, active, disabled

#### Ghost Button
- **Use**: Tertiary actions, icon buttons, subtle interactions
- **Style**: Transparent background, colored text
- **States**: Default, hover, active, disabled

#### Destructive Button
- **Use**: Delete actions, dangerous operations
- **Style**: Red background, white text
- **Confirmation**: Always require confirmation for destructive actions

### Form Elements

#### Text Input
- **Height**: Minimum 44px for accessibility
- **Padding**: 12px horizontal, 12px vertical
- **Border**: 1px solid gray-200, 2px solid blue-600 on focus
- **States**: Default, focus, error, disabled

#### Checkbox
- **Size**: 20px × 20px minimum
- **Style**: Rounded corners, custom checkmark
- **States**: Unchecked, checked, indeterminate, disabled

#### Labels
- **Position**: Above form fields
- **Required**: Marked with red asterisk
- **Help Text**: Below field in smaller gray text

### Card Components

#### Task Card
- **Background**: White with subtle border
- **Padding**: 16px on mobile, 24px on desktop
- **Hover**: Subtle shadow elevation
- **Focus**: Blue ring for keyboard users

#### Empty State
- **Icon**: Large, friendly illustration
- **Title**: Encouraging headline
- **Description**: Helpful explanation
- **Action**: Clear primary button

## Iconography

### Icon Style
- **Style**: Outline icons from Heroicons
- **Stroke Width**: 1.5px for readability
- **Size**: 16px (mobile), 20px (desktop) for inline
- **Color**: Inherit from parent text color

### Common Icons
- **Add**: Plus circle or simple plus
- **Complete**: Check circle or checkmark
- **Delete**: Trash can or X
- **Edit**: Pencil or edit icon
- **Settings**: Gear or cog
- **Menu**: Three horizontal lines

### Usage Guidelines
- Icons should clarify, not decorate
- Always include accessible text labels
- Maintain consistent style across interface
- Use familiar conventions (trash = delete)

## Motion & Animation

### Animation Principles
- **Purposeful**: Every animation serves a functional purpose
- **Subtle**: Gentle transitions that don't distract
- **Fast**: Quick durations (100-300ms) for responsiveness
- **Respectful**: Honor user preferences (prefers-reduced-motion)

### Transition System
```css
/* Standard transitions */
.transition-base {
  transition: all 200ms ease-in-out;
}

/* Color transitions */
.transition-colors {
  transition: color 200ms ease-in-out,
              background-color 200ms ease-in-out,
              border-color 200ms ease-in-out;
}

/* Transform transitions */
.transition-transform {
  transition: transform 200ms ease-in-out;
}

/* Scale on press */
.active-scale {
  transform: scale(0.95);
  transition: transform 100ms ease-in-out;
}
```

### Loading States
- **Skeleton**: Animated placeholder for content
- **Spinner**: Circular progress indicator
- **Progress Bar**: Linear progress for longer operations
- **Pulse**: Subtle pulsing for loading elements

## Accessibility Standards

### WCAG 2.1 AA Compliance

#### Color Contrast
- **Normal Text**: 4.5:1 minimum contrast ratio
- **Large Text**: 3:1 minimum contrast ratio (18pt+ or 14pt+ bold)
- **Non-text Elements**: 3:1 minimum for UI components

#### Touch Targets
- **Minimum Size**: 44px × 44px on mobile devices
- **Spacing**: 8px minimum between interactive elements
- **Visual Target**: Can be smaller if actual touch area meets minimum

#### Focus Management
- **Visible Focus**: Clear indicators on all interactive elements
- **Focus Order**: Logical tab sequence through interface
- **Focus Trap**: Modals and dropdowns contain focus appropriately
- **Skip Links**: Allow bypassing navigation

#### Screen Reader Support
- **Semantic HTML**: Proper heading hierarchy (h1 → h2 → h3)
- **ARIA Labels**: Descriptive labels for all interactive elements
- **Live Regions**: Status updates announced to screen readers
- **Alternative Text**: Descriptive alt text for meaningful images

#### Keyboard Navigation
- **Full Access**: All functionality available via keyboard
- **Shortcuts**: Common actions have keyboard shortcuts
- **Escape**: Cancel actions and close modals
- **Enter/Space**: Activate buttons and form controls

### Testing Checklist
- [ ] Color contrast meets minimum ratios
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are clearly visible
- [ ] Screen reader announces all important information
- [ ] Touch targets meet minimum size requirements
- [ ] Content reflows properly at 200% zoom
- [ ] Motion respects user preferences

## Implementation Guidelines

### CSS Architecture
- **Utility-First**: Tailwind CSS for rapid development
- **Component Classes**: Custom classes for reusable patterns
- **CSS Variables**: For theming and consistent values
- **Mobile-First**: Start with mobile styles, enhance for larger screens

### Performance
- **Critical CSS**: Inline above-the-fold styles
- **Font Loading**: Use font-display: swap for custom fonts
- **Image Optimization**: Responsive images with proper sizing
- **Bundle Size**: Monitor and optimize JavaScript bundles

### Browser Support
- **Modern Browsers**: Chrome 90+, Firefox 90+, Safari 14+, Edge 90+
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Graceful Degradation**: Advanced features fail gracefully

### Quality Assurance
- **Design Reviews**: Regular alignment with design specifications
- **Accessibility Audits**: Automated and manual testing
- **Performance Monitoring**: Core Web Vitals tracking
- **User Testing**: Validation with real users

---

This style guide serves as the single source of truth for the Todo App's visual design. All team members should reference this document when implementing features to ensure consistency and quality across the entire application.