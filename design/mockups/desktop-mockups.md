# Desktop High-Fidelity Mockups - Todo App

## Desktop Mockup 1: Empty State (1024px+)

```html
<div class="min-h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white border-b border-gray-200">
    <div class="max-w-4xl mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <h1 class="text-2xl font-bold text-gray-900">Todo App</h1>
          <div class="text-sm text-gray-500 hidden sm:block">
            Stay organized, get things done
          </div>
        </div>

        <div class="flex items-center space-x-4">
          <div class="text-sm text-gray-600 hidden lg:flex items-center space-x-6">
            <span>Total: <strong class="text-gray-900">0</strong></span>
            <span>Pending: <strong class="text-blue-600">0</strong></span>
            <span>Done: <strong class="text-green-600">0</strong></span>
          </div>

          <button class="w-10 h-10 flex items-center justify-center rounded-md text-gray-500
                         hover:text-gray-700 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                         transition-colors duration-200">
            <svg class="w-5 h-5" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span class="sr-only">Settings</span>
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="max-w-4xl mx-auto px-6 py-12">
    <!-- Add Task Section -->
    <div class="bg-white rounded-lg border border-gray-200 p-6 mb-8 shadow-sm">
      <div class="flex items-center space-x-4">
        <div class="flex-1">
          <input
            type="text"
            placeholder="What needs to be done? Press Enter to add..."
            class="w-full px-4 py-3 text-lg border-0 focus:ring-0 focus:outline-none
                   placeholder:text-gray-400"
          />
        </div>
        <button class="bg-blue-600 text-white px-6 py-3 rounded-md font-medium
                       hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                       transition-colors duration-200 flex items-center space-x-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Add Task</span>
        </button>
      </div>
    </div>

    <!-- Empty State -->
    <div class="text-center py-16">
      <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-blue-100 flex items-center justify-center">
        <svg class="w-12 h-12 text-blue-600" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      <h2 class="text-2xl font-semibold text-gray-900 mb-4">Ready to be productive?</h2>
      <p class="text-lg text-gray-600 mb-8 max-w-md mx-auto">
        Create your first task above or use <kbd class="px-2 py-1 bg-gray-100 rounded text-sm">Ctrl+N</kbd> to get started
      </p>

      <!-- Keyboard Shortcuts Preview -->
      <div class="inline-block bg-gray-50 rounded-lg p-4">
        <p class="text-sm font-medium text-gray-700 mb-2">Quick Shortcuts:</p>
        <div class="flex flex-wrap gap-4 text-xs text-gray-600">
          <span><kbd class="bg-white px-2 py-1 rounded">Ctrl+N</kbd> New task</span>
          <span><kbd class="bg-white px-2 py-1 rounded">Enter</kbd> Add task</span>
          <span><kbd class="bg-white px-2 py-1 rounded">?</kbd> Show help</span>
        </div>
      </div>
    </div>
  </main>
</div>
```

---

## Desktop Mockup 2: Task List with Content

```html
<div class="min-h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
    <div class="max-w-4xl mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <h1 class="text-2xl font-bold text-gray-900">Todo App</h1>
          <div class="text-sm text-gray-500 hidden sm:block">
            Stay organized, get things done
          </div>
        </div>

        <div class="flex items-center space-x-6">
          <div class="text-sm text-gray-600 hidden lg:flex items-center space-x-6">
            <span>Total: <strong class="text-gray-900">4</strong></span>
            <span>Pending: <strong class="text-blue-600">3</strong></span>
            <span>Done: <strong class="text-green-600">1</strong></span>
          </div>

          <button class="w-10 h-10 flex items-center justify-center rounded-md text-gray-500
                         hover:text-gray-700 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="max-w-4xl mx-auto px-6 py-8">
    <!-- Quick Add Task -->
    <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6 shadow-sm">
      <div class="flex items-center space-x-4">
        <div class="flex-1">
          <input
            type="text"
            placeholder="Add a new task... (Press Enter to save)"
            class="w-full px-4 py-2 text-base border-0 focus:ring-0 focus:outline-none
                   placeholder:text-gray-400"
          />
        </div>
        <button class="bg-blue-600 text-white px-4 py-2 rounded-md font-medium text-sm
                       hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                       transition-colors duration-200">
          Add Task
        </button>
      </div>
    </div>

    <!-- Filter Tabs -->
    <div class="bg-white rounded-lg border border-gray-200 mb-6">
      <div class="flex border-b border-gray-200" role="tablist">
        <button class="flex-1 px-6 py-4 text-sm font-medium text-blue-600 border-b-2 border-blue-600
                       focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none rounded-tl-lg"
                role="tab" aria-selected="true">
          All Tasks
          <span class="ml-2 bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">4</span>
        </button>
        <button class="flex-1 px-6 py-4 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50
                       focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none"
                role="tab" aria-selected="false">
          Pending
          <span class="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">3</span>
        </button>
        <button class="flex-1 px-6 py-4 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50
                       focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none rounded-tr-lg"
                role="tab" aria-selected="false">
          Completed
          <span class="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">1</span>
        </button>
      </div>

      <!-- Task List -->
      <div class="divide-y divide-gray-200">
        <!-- Task 1 - Pending with Due Date -->
        <div class="p-6 hover:bg-gray-50 transition-colors duration-200 group">
          <div class="flex items-start space-x-4">
            <label class="flex items-center pt-1">
              <input type="checkbox" class="w-5 h-5 rounded border-2 border-gray-300
                                           text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <span class="sr-only">Mark task as complete</span>
            </label>

            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="text-lg font-medium text-gray-900 leading-tight">
                    Buy groceries for dinner
                  </h3>
                  <p class="text-gray-600 mt-1">
                    Milk, bread, eggs, and vegetables for tonight's dinner
                  </p>

                  <div class="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1.5 text-yellow-500" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Due today
                    </span>
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Created 2 hours ago
                    </span>
                  </div>
                </div>

                <div class="flex items-center space-x-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                                 hover:text-blue-600 hover:bg-blue-50 focus:ring-2 focus:ring-blue-500"
                          title="Edit task">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                                 hover:text-red-600 hover:bg-red-50 focus:ring-2 focus:ring-red-500"
                          title="Delete task">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Task 2 - Completed -->
        <div class="p-6 hover:bg-gray-50 transition-colors duration-200 group bg-green-50/30">
          <div class="flex items-start space-x-4">
            <label class="flex items-center pt-1">
              <input type="checkbox" checked class="w-5 h-5 rounded border-2 border-green-500
                                                   bg-green-500 text-white focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
              <span class="sr-only">Mark task as incomplete</span>
            </label>

            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="text-lg font-medium text-gray-500 line-through leading-tight">
                    Complete project proposal
                  </h3>
                  <p class="text-gray-400 mt-1 line-through">
                    Final review and submission for Q4 project
                  </p>

                  <div class="flex items-center space-x-4 mt-3 text-sm text-gray-400">
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1.5 text-green-500" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M5 13l4 4L19 7" />
                      </svg>
                      Completed 30 minutes ago
                    </span>
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Created yesterday
                    </span>
                  </div>
                </div>

                <div class="flex items-center space-x-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                                 hover:text-red-600 hover:bg-red-50 focus:ring-2 focus:ring-red-500"
                          title="Delete task">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Task 3 - Pending -->
        <div class="p-6 hover:bg-gray-50 transition-colors duration-200 group">
          <div class="flex items-start space-x-4">
            <label class="flex items-center pt-1">
              <input type="checkbox" class="w-5 h-5 rounded border-2 border-gray-300
                                           text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <span class="sr-only">Mark task as complete</span>
            </label>

            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="text-lg font-medium text-gray-900 leading-tight">
                    Call mom
                  </h3>
                  <p class="text-gray-600 mt-1">
                    Quick catch-up call to see how she's doing
                  </p>

                  <div class="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Created this morning
                    </span>
                  </div>
                </div>

                <div class="flex items-center space-x-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                                 hover:text-blue-600 hover:bg-blue-50 focus:ring-2 focus:ring-blue-500"
                          title="Edit task">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button class="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                                 hover:text-red-600 hover:bg-red-50 focus:ring-2 focus:ring-red-500"
                          title="Delete task">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Keyboard Shortcuts Help -->
    <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="text-sm font-medium text-gray-700">Keyboard Shortcuts</span>
        </div>

        <div class="flex flex-wrap gap-4 text-xs text-gray-600">
          <span><kbd class="bg-gray-100 px-2 py-1 rounded">Ctrl+N</kbd> New task</span>
          <span><kbd class="bg-gray-100 px-2 py-1 rounded">Enter</kbd> Save</span>
          <span><kbd class="bg-gray-100 px-2 py-1 rounded">Space</kbd> Toggle</span>
          <span><kbd class="bg-gray-100 px-2 py-1 rounded">Del</kbd> Delete</span>
          <span><kbd class="bg-gray-100 px-2 py-1 rounded">?</kbd> Help</span>
        </div>
      </div>
    </div>
  </main>
</div>
```

## Desktop-Specific Features

### Enhanced Productivity Features
- **Quick Add Input**: Persistent input field at top for fast task creation
- **Inline Editing**: Click-to-edit functionality for task titles and descriptions
- **Hover Actions**: Edit and delete buttons appear on hover
- **Keyboard Shortcuts**: Full keyboard support for power users
- **Rich Metadata**: Shows creation dates, completion times, and due dates

### Layout Optimizations
- **Centered Layout**: Max-width container for optimal reading experience
- **Information Density**: More task details visible without scrolling
- **Sticky Header**: Navigation remains accessible while scrolling
- **Visual Hierarchy**: Clear distinction between task states and priorities

### Interactive Enhancements
- **Context Menus**: Right-click actions for advanced users (future)
- **Drag & Drop**: Task reordering capabilities (future)
- **Bulk Selection**: Multi-select for batch operations (future)
- **Advanced Filtering**: Search and complex filters (future)

## Accessibility on Desktop

### Keyboard Navigation
- **Tab Order**: Logical focus flow through all interactive elements
- **Arrow Keys**: Navigate between tasks in list
- **Enter/Space**: Activate buttons and checkboxes
- **Escape**: Cancel editing or close modals

### Focus Management
- **Visible Focus**: Clear focus indicators on all elements
- **Focus Trap**: Modals and dropdowns trap focus appropriately
- **Skip Links**: Navigation shortcuts for screen reader users

### Screen Reader Enhancements
- **Landmark Regions**: Main, nav, header properly marked
- **Heading Structure**: Logical heading hierarchy (h1 > h2 > h3)
- **Status Updates**: Live regions announce task completion
- **Button Labels**: Descriptive labels for all actions

### Performance Considerations
- **Virtual Scrolling**: Efficient rendering for large task lists
- **Optimistic Updates**: Immediate feedback for user actions
- **Efficient Re-renders**: Minimized layout shifts and reflows
- **Lazy Loading**: Progressive enhancement for complex features