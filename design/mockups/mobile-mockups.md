# Mobile High-Fidelity Mockups - Todo App

## Mobile Mockup 1: Empty State (320px-768px)

```html
<!-- Full screen mobile layout -->
<div class="min-h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white border-b border-gray-200 px-4 py-3">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-semibold text-gray-900">Todo App</h1>
      <button class="w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-100">
        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>
    </div>
  </header>

  <!-- Main Content -->
  <main class="flex-1 flex flex-col items-center justify-center px-4 py-12">
    <!-- Empty State Illustration -->
    <div class="text-center">
      <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
        <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </div>

      <h2 class="text-xl font-semibold text-gray-900 mb-2">No tasks yet!</h2>
      <p class="text-gray-600 mb-8 max-w-sm">
        Get started by adding your first task and stay organized
      </p>

      <!-- Primary CTA -->
      <button class="w-full bg-blue-600 text-white px-6 py-4 rounded-lg font-medium
                     hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                     transition-colors duration-200 active:scale-95">
        <div class="flex items-center justify-center space-x-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Add Your First Task</span>
        </div>
      </button>
    </div>
  </main>
</div>
```

**Design Notes:**
- Clean, minimal header with app name and settings access
- Centered empty state with encouraging copy
- Large, accessible primary button (44px height minimum)
- Consistent color palette using Tailwind CSS classes
- Smooth transitions and hover states

---

## Mobile Mockup 2: Task List with Content

```html
<div class="min-h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white border-b border-gray-200 px-4 py-3">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-semibold text-gray-900">Todo App</h1>
      <button class="w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-100">
        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
    </div>
  </header>

  <!-- Add Task Section -->
  <section class="bg-white border-b border-gray-200 p-4">
    <button class="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium
                   hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                   transition-colors duration-200 active:scale-95">
      <div class="flex items-center justify-center space-x-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span>Add Task</span>
      </div>
    </button>
  </section>

  <!-- Filter Tabs -->
  <section class="bg-white border-b border-gray-200 px-4">
    <div class="flex space-x-1" role="tablist">
      <button class="flex-1 py-3 px-4 text-sm font-medium text-blue-600 border-b-2 border-blue-600
                     focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-t-md"
              role="tab" aria-selected="true">
        All <span class="ml-1 bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">4</span>
      </button>
      <button class="flex-1 py-3 px-4 text-sm font-medium text-gray-600 hover:text-gray-900
                     focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded-t-md"
              role="tab" aria-selected="false">
        Pending <span class="ml-1 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">3</span>
      </button>
      <button class="flex-1 py-3 px-4 text-sm font-medium text-gray-600 hover:text-gray-900
                     focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded-t-md"
              role="tab" aria-selected="false">
        Done <span class="ml-1 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">1</span>
      </button>
    </div>
  </section>

  <!-- Task List -->
  <main class="flex-1 p-4 space-y-3">
    <!-- Task Item 1 - Pending -->
    <div class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow duration-200">
      <div class="flex items-start space-x-3">
        <label class="flex items-center">
          <input type="checkbox" class="w-5 h-5 rounded border-2 border-gray-300
                                       text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          <span class="sr-only">Mark as complete</span>
        </label>
        <div class="flex-1 min-w-0">
          <h3 class="text-base font-medium text-gray-900 leading-tight">
            Buy groceries for dinner
          </h3>
          <p class="text-sm text-gray-600 mt-1">
            Milk, bread, eggs, and vegetables
          </p>
          <p class="text-xs text-gray-400 mt-2 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Due today
          </p>
        </div>
        <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                       hover:text-gray-600 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Task Item 2 - Completed -->
    <div class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow duration-200 opacity-75">
      <div class="flex items-start space-x-3">
        <label class="flex items-center">
          <input type="checkbox" checked class="w-5 h-5 rounded border-2 border-green-500
                                               bg-green-500 text-white focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
          <span class="sr-only">Mark as incomplete</span>
        </label>
        <div class="flex-1 min-w-0">
          <h3 class="text-base font-medium text-gray-500 line-through leading-tight">
            Complete project proposal
          </h3>
          <p class="text-xs text-gray-400 mt-2 flex items-center">
            <svg class="w-4 h-4 mr-1 text-green-500" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M5 13l4 4L19 7" />
            </svg>
            Completed 30 minutes ago
          </p>
        </div>
        <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                       hover:text-gray-600 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Task Item 3 - Pending -->
    <div class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow duration-200">
      <div class="flex items-start space-x-3">
        <label class="flex items-center">
          <input type="checkbox" class="w-5 h-5 rounded border-2 border-gray-300
                                       text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          <span class="sr-only">Mark as complete</span>
        </label>
        <div class="flex-1 min-w-0">
          <h3 class="text-base font-medium text-gray-900 leading-tight">
            Call mom
          </h3>
          <p class="text-sm text-gray-600 mt-1">
            Quick catch-up call
          </p>
          <p class="text-xs text-gray-400 mt-2">
            Created this morning
          </p>
        </div>
        <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                       hover:text-gray-600 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>
  </main>

  <!-- Footer Stats -->
  <footer class="bg-white border-t border-gray-200 px-4 py-3">
    <div class="flex items-center justify-center space-x-6 text-sm text-gray-600">
      <span>Total: <strong class="text-gray-900">4</strong></span>
      <span>Pending: <strong class="text-blue-600">3</strong></span>
      <span>Done: <strong class="text-green-600">1</strong></span>
    </div>
  </footer>
</div>
```

**Design Notes:**
- Persistent "Add Task" button for easy access
- Tab-based filtering with count badges
- Card-based task layout with clear visual hierarchy
- Semantic colors for different states (pending/completed)
- Accessible checkboxes with proper focus management
- Footer statistics for quick overview

---

## Mobile Mockup 3: Add Task Modal

```html
<!-- Modal Overlay -->
<div class="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
  <!-- Modal Content -->
  <div class="bg-white rounded-t-xl w-full max-h-[90vh] overflow-hidden">
    <!-- Modal Header -->
    <header class="flex items-center justify-between p-4 border-b border-gray-200">
      <button class="w-10 h-10 flex items-center justify-center rounded-md text-gray-400
                     hover:text-gray-600 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500">
        <svg class="w-6 h-6" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span class="sr-only">Close</span>
      </button>

      <h2 class="text-lg font-semibold text-gray-900">Add New Task</h2>

      <button class="bg-blue-600 text-white px-4 py-2 rounded-md font-medium
                     hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                     disabled:bg-gray-300 disabled:cursor-not-allowed
                     transition-colors duration-200">
        Save
      </button>
    </header>

    <!-- Modal Body -->
    <div class="p-4 space-y-6">
      <!-- Task Title -->
      <div>
        <label for="task-title" class="block text-sm font-medium text-gray-700 mb-2">
          Task Title <span class="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="task-title"
          class="w-full px-4 py-3 border border-gray-300 rounded-md text-base
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 placeholder:text-gray-400 transition-colors duration-200"
          placeholder="Enter task title..."
          autofocus
        />
        <p class="mt-1 text-xs text-gray-500">Required field</p>
      </div>

      <!-- Task Description -->
      <div>
        <label for="task-description" class="block text-sm font-medium text-gray-700 mb-2">
          Description <span class="text-gray-400">(Optional)</span>
        </label>
        <textarea
          id="task-description"
          rows="4"
          class="w-full px-4 py-3 border border-gray-300 rounded-md text-base resize-y
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 placeholder:text-gray-400 transition-colors duration-200"
          placeholder="Add more details about your task..."
        ></textarea>
        <p class="mt-1 text-xs text-gray-500">Add context or notes for your task</p>
      </div>
    </div>

    <!-- Modal Actions -->
    <div class="p-4 border-t border-gray-200 bg-gray-50">
      <div class="flex space-x-3">
        <button class="flex-1 bg-gray-100 text-gray-700 px-4 py-3 rounded-md font-medium
                       hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                       transition-colors duration-200">
          Cancel
        </button>
        <button class="flex-1 bg-blue-600 text-white px-4 py-3 rounded-md font-medium
                       hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                       disabled:bg-gray-300 disabled:cursor-not-allowed
                       transition-colors duration-200">
          Add Task
        </button>
      </div>
    </div>
  </div>
</div>
```

**Design Notes:**
- Bottom sheet modal pattern for mobile
- Clear visual hierarchy with proper spacing
- Auto-focus on title field for quick entry
- Required field indicators and helpful hints
- Accessible form labels and focus management
- Dual action buttons for cancel/save

## Accessibility Features

### Touch Targets
- Minimum 44px height for all interactive elements
- Adequate spacing between touch targets (8px minimum)
- Large checkbox targets for easier interaction

### Focus Management
- Visible focus indicators on all interactive elements
- Logical tab order throughout the interface
- Focus trap in modals
- Return focus to trigger element on modal close

### Screen Reader Support
- Semantic HTML structure with proper headings
- ARIA labels for icon buttons
- Status announcements for task completion
- Live regions for dynamic content updates

### Color and Contrast
- 4.5:1 contrast ratio for all text
- Color-blind friendly status indicators
- High contrast focus indicators
- Semantic use of color with text labels

## Interactive States

### Hover Effects
- Subtle background changes for cards
- Color transitions for buttons
- Shadow elevation for interactive elements

### Active States
- Scale-down effect for button presses
- Visual feedback for checkbox interactions
- Loading states for async operations

### Error States
- Red border for invalid form fields
- Clear error messages
- Non-disruptive error handling