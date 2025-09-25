# Mobile Wireframes - Todo App (320px - 768px)

## Screen 1: Empty State (First Time User)

```
┌─────────────────────────────────┐
│ [☰] Todo App            [•••]   │
├─────────────────────────────────┤
│                                 │
│           📝                    │
│      No tasks yet!              │
│   Get started by adding         │
│      your first task           │
│                                 │
│  ┌─────────────────────────┐    │
│  │     + Add Task          │    │
│  └─────────────────────────┘    │
│                                 │
│                                 │
│                                 │
│                                 │
│                                 │
│                                 │
│                                 │
└─────────────────────────────────┘
```

**Key Elements:**
- Simple header with app name and menu/settings
- Centered empty state with encouraging copy
- Primary CTA button (Add Task) prominent and accessible
- Minimum 44px touch target for button

---

## Screen 2: Main Task List View

```
┌─────────────────────────────────┐
│ [☰] Todo App            [•••]   │
├─────────────────────────────────┤
│ ┌─────────────────────────────┐ │
│ │     + Add Task              │ │
│ └─────────────────────────────┘ │
│                                 │
│ [All] [Pending] [Completed]     │
│ ────────────────────────────    │
│                                 │
│ □ Buy groceries for dinner      │
│   Due today                     │
│ ─────────────────────────────   │
│ ☑ Complete project proposal    │
│   Added yesterday              │
│ ─────────────────────────────   │
│ □ Call mom                      │
│   Quick catch-up call          │
│ ─────────────────────────────   │
│ □ Review team feedback         │
│ ─────────────────────────────   │
│                                 │
│ Total: 4 | Pending: 3 | Done: 1│
└─────────────────────────────────┘
```

**Key Elements:**
- Fixed header with consistent Add Task button at top
- Filter tabs for task status (All/Pending/Completed)
- Task list with checkboxes, titles, and optional descriptions
- Task status indicators (due dates, completed styling)
- Footer with task count summary

---

## Screen 3: Add/Edit Task Modal

```
┌─────────────────────────────────┐
│ [×]    Add New Task        [✓]  │
├─────────────────────────────────┤
│                                 │
│ Task Title *                    │
│ ┌─────────────────────────────┐ │
│ │ Buy groceries              │ │
│ └─────────────────────────────┘ │
│                                 │
│ Description (Optional)          │
│ ┌─────────────────────────────┐ │
│ │ Milk, bread, eggs, and     │ │
│ │ vegetables for dinner      │ │
│ │                            │ │
│ └─────────────────────────────┘ │
│                                 │
│                                 │
│  ┌──────────┐ ┌──────────┐     │
│  │  Cancel  │ │   Save   │     │
│  └──────────┘ └──────────┘     │
│                                 │
└─────────────────────────────────┘
```

**Key Elements:**
- Full-screen modal on mobile for focused task entry
- Required field indicator (*)
- Auto-focus on title field
- Optional description with multi-line support
- Clear action buttons (Cancel/Save)

---

## Screen 4: Task Actions (Swipe/Tap Interactions)

```
┌─────────────────────────────────┐
│ Task: "Buy groceries"           │
├─────────────────────────────────┤
│                                 │
│ □ Buy groceries for dinner      │
│   Due today                     │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ [✓] Complete                │ │
│ │ [✏] Edit                    │ │
│ │ [🗑] Delete                  │ │
│ └─────────────────────────────┘ │
│                                 │
│ ─ or swipe left/right ─        │
│                                 │
│ ← [🗑] Buy groceries... [✓] →   │
│                                 │
└─────────────────────────────────┘
```

**Key Elements:**
- Context menu for task actions
- Swipe gestures for common actions
- Visual feedback for interactions
- Confirmation for destructive actions

## User Flow: Quick Task Creation (Mobile)

1. **Entry Point**: User opens app
2. **Action**: Taps prominent "Add Task" button
3. **Input**: Types task title (required)
4. **Optional**: Adds description
5. **Save**: Taps "Save" or presses Enter
6. **Feedback**: Returns to list with new task visible and success indication

## Accessibility Considerations

- **Touch Targets**: All interactive elements minimum 44x44px
- **Focus Management**: Modal traps focus, returns to trigger on close
- **Screen Reader**: Proper labels, status announcements
- **High Contrast**: Works with high contrast mode
- **Keyboard**: Full keyboard navigation support

## Performance Notes

- **Progressive Enhancement**: Core functionality works without JS
- **Fast Interactions**: <100ms response time for task operations
- **Offline Support**: Local storage ensures data persistence
- **Minimal Layout Shifts**: Fixed header, consistent spacing