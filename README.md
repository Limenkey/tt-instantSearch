# Search Users Application

A React-based search application that demonstrates real-time user search with debouncing, URL synchronization, error handling, and race condition prevention.

## Features

- **Real-time Search**: Debounced search with 400ms delay for optimal performance
- **URL Synchronization**: Search queries are reflected in URL parameters and support browser navigation
- **Race Condition Prevention**: Sophisticated request tracking prevents stale results from overwriting newer ones
- **Error Handling**: Comprehensive error states with retry functionality
- **Responsive UI**: Clean, modern interface with loading states and user feedback

## Architecture

This project follows **Feature-Sliced Design** principles with a clean separation of concerns:

```
src/
├── entities/           # Business entities and data layer
│   ├── user/          # User-related types and API
│   └── mocks/         # Mock data for development
├── features/          # Self-contained features
│   ├── SearchBar/     # Search input component
│   └── UsersList/     # Results display component
├── widgets/           # Complex UI blocks
│   └── SearchUsersWidget/ # Main search widget
└── pages/             # Application pages
    └── SearchPage/    # Search page implementation
```

### Key Architectural Decisions

- **Custom Hooks**: `useSearch` for URL sync, `useUsersList` for search logic
- **Race Condition Handling**: Request ID tracking prevents stale responses
- **Error Boundaries**: Graceful error handling with retry mechanisms
- **TypeScript**: Full type safety throughout the application
- **Minimal Dependencies**: Only React and TypeScript, no external UI libraries

## Development

### Prerequisites
- Node.js (v20.19.0 or higher)
- npm or yarn

### Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Requirements Fulfilled

✅ **Real-time Search**: Debounced API calls on user input  
✅ **URL Parameters**: Search string synced with query parameters  
✅ **Race Condition Prevention**: Stale responses don't overwrite newer results  
✅ **Error Handling**: Comprehensive error states with retry functionality  
✅ **React + TypeScript**: Modern development stack  
✅ **Clean Architecture**: Feature-sliced design with minimal dependencies  
✅ **Good UX**: Loading states, error feedback, and responsive design  

## Use Cases

This implementation demonstrates best practices for:
- Real-time search applications
- Race condition handling in async operations
- URL state management
- Error handling and user feedback
- Clean React architecture patterns
