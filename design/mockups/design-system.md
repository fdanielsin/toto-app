# Todo App Design System

## Color Palette

### Primary Colors
- **Primary**: `bg-blue-600` - Main actions, links, focus states
- **Primary Hover**: `bg-blue-700` - Interactive state
- **Primary Light**: `bg-blue-50` - Subtle backgrounds
- **Primary Text**: `text-blue-600` - Colored text

### Semantic Colors
- **Success**: `bg-green-600` - Completed tasks, success states
- **Success Light**: `bg-green-50` - Success backgrounds
- **Destructive**: `bg-red-600` - Delete actions, errors
- **Destructive Light**: `bg-red-50` - Error backgrounds
- **Warning**: `bg-yellow-500` - Due dates, alerts
- **Warning Light**: `bg-yellow-50` - Warning backgrounds

### Neutral Colors
- **Background**: `bg-white` - Main background
- **Surface**: `bg-gray-50` - Cards, elevated surfaces
- **Border**: `border-gray-200` - Dividers, component borders
- **Text Primary**: `text-gray-900` - Main content text
- **Text Secondary**: `text-gray-600` - Secondary text, descriptions
- **Text Muted**: `text-gray-400` - Timestamps, metadata

### Dark Mode (Future)
- **Background**: `bg-gray-900`
- **Surface**: `bg-gray-800`
- **Border**: `border-gray-700`
- **Text Primary**: `text-gray-100`

## Typography Scale

### Font Family
- **Sans**: `font-sans` (system font stack for performance)
- **Mono**: `font-mono` (for code/technical content if needed)

### Font Sizes & Weights
- **Display**: `text-3xl font-bold` (24px) - Page titles
- **Heading**: `text-xl font-semibold` (20px) - Section headers
- **Body**: `text-base font-normal` (16px) - Main content
- **Caption**: `text-sm font-normal` (14px) - Metadata, timestamps
- **Small**: `text-xs font-normal` (12px) - Labels, fine print

### Line Heights
- **Tight**: `leading-tight` - Headlines
- **Normal**: `leading-normal` - Body text
- **Relaxed**: `leading-relaxed` - Long-form content

## Spacing System

### Base Unit: 4px (rem/0.25)
- **xs**: `space-x-1` (4px)
- **sm**: `space-x-2` (8px)
- **md**: `space-x-4` (16px)
- **lg**: `space-x-6` (24px)
- **xl**: `space-x-8` (32px)
- **2xl**: `space-x-12` (48px)

### Component Spacing
- **Padding Small**: `p-2` (8px) - Buttons, small components
- **Padding Medium**: `p-4` (16px) - Cards, containers
- **Padding Large**: `p-6` (24px) - Main content areas
- **Margin Stack**: `space-y-4` (16px) - Vertical rhythm

## Component Specifications

### Button System
```css
/* Primary Action Button */
.btn-primary {
  @apply bg-blue-600 text-white px-6 py-3 rounded-md font-medium
         hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
         disabled:bg-gray-300 disabled:cursor-not-allowed
         transition-colors duration-200;
  min-height: 44px; /* Touch target */
}

/* Secondary Button */
.btn-secondary {
  @apply bg-gray-100 text-gray-900 px-6 py-3 rounded-md font-medium
         hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
         disabled:bg-gray-50 disabled:text-gray-400
         transition-colors duration-200;
  min-height: 44px;
}

/* Destructive Button */
.btn-destructive {
  @apply bg-red-600 text-white px-6 py-3 rounded-md font-medium
         hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2
         transition-colors duration-200;
  min-height: 44px;
}

/* Ghost Button */
.btn-ghost {
  @apply text-gray-600 px-3 py-2 rounded-md font-medium
         hover:bg-gray-100 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
         transition-colors duration-200;
  min-height: 44px;
}
```

### Input System
```css
/* Text Input */
.input {
  @apply w-full px-3 py-3 border border-gray-200 rounded-md
         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
         placeholder:text-gray-400 text-base
         disabled:bg-gray-50 disabled:text-gray-400
         transition-colors duration-200;
  min-height: 44px;
}

/* Textarea */
.textarea {
  @apply w-full px-3 py-3 border border-gray-200 rounded-md
         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
         placeholder:text-gray-400 text-base resize-y
         disabled:bg-gray-50 disabled:text-gray-400
         transition-colors duration-200;
  min-height: 88px;
}
```

### Checkbox System
```css
/* Task Checkbox */
.checkbox {
  @apply w-5 h-5 rounded border-2 border-gray-300
         checked:bg-blue-600 checked:border-blue-600
         focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
         transition-colors duration-200;
}

/* Large Touch Checkbox (Mobile) */
.checkbox-lg {
  @apply w-6 h-6 rounded border-2 border-gray-300
         checked:bg-blue-600 checked:border-blue-600
         focus:ring-2 focus:ring-blue-500 focus:ring-offset-2;
}
```

### Card System
```css
/* Task Card */
.card {
  @apply bg-white border border-gray-200 rounded-lg p-4
         hover:shadow-sm transition-shadow duration-200;
}

/* Interactive Card */
.card-interactive {
  @apply bg-white border border-gray-200 rounded-lg p-4
         hover:shadow-sm hover:border-gray-300
         focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2
         transition-all duration-200 cursor-pointer;
}
```

## Interactive States

### Focus Management
- **Focus Ring**: `ring-2 ring-blue-500 ring-offset-2`
- **Focus Visible**: Only show on keyboard navigation
- **Focus Trap**: Modal dialogs trap focus

### Hover Effects
- **Subtle Elevation**: `hover:shadow-sm`
- **Color Transitions**: `transition-colors duration-200`
- **Transform Effects**: `hover:scale-105` (sparingly)

### Loading States
- **Skeleton**: `animate-pulse bg-gray-200`
- **Spinner**: Custom loading spinner component
- **Button Loading**: Disabled state with spinner

### Error States
- **Form Errors**: `border-red-500 text-red-600`
- **Error Messages**: `text-red-600 text-sm`

## Layout System

### Container
```css
.container {
  @apply max-w-4xl mx-auto px-4 sm:px-6 lg:px-8;
}
```

### Grid System
```css
/* Mobile-first responsive grid */
.grid-responsive {
  @apply grid grid-cols-1 gap-4
         sm:grid-cols-2 sm:gap-6
         lg:grid-cols-3 lg:gap-8;
}
```

### Flex Utilities
- **Stack**: `flex flex-col space-y-4`
- **Row**: `flex items-center space-x-4`
- **Center**: `flex items-center justify-center`
- **Between**: `flex items-center justify-between`

## Breakpoints

### Mobile First Approach
- **sm**: 640px+ (Tablet portrait)
- **md**: 768px+ (Tablet landscape)
- **lg**: 1024px+ (Desktop)
- **xl**: 1280px+ (Large desktop)
- **2xl**: 1536px+ (Extra large)

### Touch Targets
- **Minimum Size**: 44x44px (WCAG AA)
- **Comfortable Size**: 48x48px
- **Spacing**: 8px minimum between targets

## Animation & Transitions

### Micro-interactions
```css
/* Smooth transitions for all interactive elements */
.transition-base {
  @apply transition-colors duration-200 ease-in-out;
}

/* Scale animation for buttons */
.scale-press {
  @apply active:scale-95 transition-transform duration-100;
}

/* Fade animations */
.fade-in {
  @apply animate-in fade-in duration-200;
}
```

### Loading Animations
```css
.skeleton {
  @apply animate-pulse bg-gray-200 rounded;
}

.spinner {
  @apply animate-spin rounded-full border-2 border-gray-300 border-t-blue-600;
}
```

## Accessibility Standards

### Color Contrast
- **Normal Text**: 4.5:1 minimum
- **Large Text**: 3:1 minimum
- **Non-text Elements**: 3:1 minimum

### Focus Indicators
- **Keyboard Focus**: Always visible
- **Focus Ring**: 2px minimum
- **Color Independence**: Focus visible without color

### Screen Reader Support
- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: Descriptive labels for actions
- **Live Regions**: Status updates announced
- **Skip Links**: Navigation shortcuts