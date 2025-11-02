# Todo App Frontend

A beautiful and modern todo application built with Next.js and Mantine UI.

## Features

- **Modern UI**: Beautiful and responsive design with Mantine components
- **Real-time Updates**: Instant feedback with optimistic updates
- **Advanced Filtering**: Filter by status, priority, and search
- **Sorting**: Sort todos by various fields (date, priority, title)
- **Statistics Dashboard**: Visual stats showing todo counts and progress
- **Date Management**: Set and track due dates with calendar picker
- **Priority Levels**: Organize tasks by priority (low, medium, high)
- **Status Tracking**: Track progress (pending, in-progress, completed)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Form Validation**: Client-side validation using Yup
- **Notifications**: Toast notifications for all actions

## Tech Stack

- **Next.js 15** - React framework
- **React 19** - UI library
- **Mantine UI v7** - Component library
- **TanStack Query** (React Query) - Server state management
- **Zustand** - Client state management
- **Axios** - HTTP client
- **Yup** - Schema validation
- **date-fns** - Date formatting
- **Tabler Icons** - Icon library

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Running backend server (see backend README)

## Installation

1. Navigate to the frontend directory:
```bash
cd todo-demo-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

The application will be available at `http://localhost:3000`

## Features Walkthrough

### Dashboard
- Overview of all todos
- Quick statistics at a glance
- Filter and search capabilities
- Responsive grid layout

### Creating a Todo
1. Click the "Create Todo" button
2. Fill in the todo details:
   - **Title** (required)
   - **Description** (optional)
   - **Status** (pending, in-progress, completed)
   - **Priority** (low, medium, high)
   - **Due Date** (optional)
3. Click "Create Todo" to save

### Editing a Todo
1. Click the three-dot menu on any todo card
2. Select "Edit"
3. Modify the fields
4. Click "Update Todo" to save

### Changing Todo Status
- Use the quick actions menu to:
  - Mark as Completed
  - Mark as In Progress
  - Mark as Pending

### Filtering Todos
- **By Status**: All, Pending, In Progress, Completed
- **By Priority**: All, Low, Medium, High
- **By Search**: Search in title and description
- **Sort By**: Created date, Updated date, Due date, Priority, Title
- **Sort Order**: Ascending or Descending

### Statistics
The dashboard shows:
- Total todos
- Pending count
- In-progress count
- Completed count
- High priority count
- Overdue count

## Project Structure

```
todo-demo-frontend/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── layout.js       # Root layout
│   │   └── page.js         # Home page (Todo dashboard)
│   ├── components/         # React components
│   │   ├── TodoCard.js     # Todo item card
│   │   ├── TodoForm.js     # Create/Edit form
│   │   ├── TodoFilters.js  # Filter controls
│   │   └── TodoStats.js    # Statistics display
│   ├── hooks/              # Custom React hooks
│   │   └── useTodos.js     # Todo CRUD hooks
│   ├── layouts/            # Layout components
│   │   └── BasicAppShellLayout.js
│   ├── providers/          # Context providers
│   │   ├── RootProvider.js
│   │   ├── MantineProvider.js
│   │   └── QueryClientProvider.js
│   ├── schemas/            # Validation schemas
│   │   └── todoSchema.js
│   ├── services/           # API services
│   │   ├── api/
│   │   │   └── apiClient.js
│   │   └── todoService.js
│   ├── store/              # Zustand stores
│   │   └── store.js
│   └── styles/             # Global styles
│       └── global.css
├── package.json
└── README.md
```

## Key Components

### TodoCard
Displays individual todo with:
- Title and description
- Status and priority badges
- Due date
- Quick action menu
- Edit and delete options

### TodoForm
Modal form for creating/editing todos with:
- Field validation
- Date picker
- Status and priority selectors
- Error handling

### TodoFilters
Filter bar with:
- Search input
- Status dropdown
- Priority dropdown
- Sort options
- Clear filters button

### TodoStats
Statistics grid showing:
- Total, pending, in-progress, completed counts
- High priority and overdue counts
- Visual icons and colors

## State Management

### Server State (TanStack Query)
- Caching and automatic refetching
- Optimistic updates
- Error handling
- Loading states

### Client State (Zustand)
- Available for future features (auth, preferences, etc.)

## Styling

The app uses:
- Mantine's built-in theming system
- CSS modules for custom styles
- Responsive breakpoints
- Custom color schemes for priorities and statuses

## API Integration

All API calls are handled through:
1. **apiClient.js** - Axios instance with base configuration
2. **todoService.js** - Service methods for todo operations
3. **useTodos.js** - React Query hooks for data fetching and mutations

## Error Handling

- Form validation errors displayed inline
- API errors shown as toast notifications
- Loading states for better UX
- Graceful fallbacks for empty states

## Responsive Design

Breakpoints:
- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

## Future Enhancements

- User authentication
- Dark mode toggle
- Drag and drop reordering
- Task categories/tags
- Subtasks support
- File attachments
- Export/Import functionality
- Keyboard shortcuts
- Offline support with PWA
- Real-time collaboration

## Performance Optimizations

- Server-side rendering with Next.js
- Automatic code splitting
- Image optimization
- React Query caching
- Lazy loading of modals
- Memoized components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
