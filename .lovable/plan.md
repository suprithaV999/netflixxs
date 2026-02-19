

# MovieFlix — Netflix-Style Movie Browser

## 1. Dark Theme & Design System
- Update CSS variables to a Netflix-inspired dark theme (`#141414` background, red accent `#E50914`)
- Dark cards, light text, smooth hover scale animations on movie posters

## 2. Authentication (localStorage)
- **Auth Context** managing login state via Context API + localStorage
- **Login Page** with email/password form, Netflix-style centered layout
- **ProtectedRoute** component that redirects unauthenticated users to login
- Logout button in navbar

## 3. Layout & Navbar
- Fixed top **Navbar** with MovieFlix logo, navigation links, search bar, and logout
- Transparent-to-dark scroll effect like Netflix

## 4. Home Page
- **Hero Banner** featuring a spotlight movie with backdrop, title, plot summary, and "More Info" button
- Multiple **MovieRow** components (horizontal scrollable carousels) for categories like "Popular", "Action", "Comedy" etc., each fetching from OMDb API with different search terms
- **MovieCard** component showing poster, title, and year with hover animation

## 5. Search Page
- Search bar in navbar triggers navigation to `/search?q=...`
- Results displayed in a responsive grid of MovieCards
- Live results fetched from OMDb API as user types/submits

## 6. Movie Details Page
- Route: `/movie/:id`
- Full details: poster, title, year, genre, director, actors, plot, IMDB rating, runtime
- Fetched by OMDb movie ID (`?i=tt...`)
- Clean layout with large poster and info section

## 7. API Service Layer
- `src/services/omdb.ts` — centralized API functions using fetch + React Query
- Functions: `searchMovies(query)`, `getMovieById(id)`, `getMoviesByCategory(term)`

## 8. Routing
- `/login` — Login Page
- `/` — Home Page (protected)
- `/search` — Search Results (protected)
- `/movie/:id` — Movie Details (protected)
- `*` — 404 Not Found

## 9. Responsive Design
- Mobile: single-column grids, collapsible navbar
- Tablet: 2-3 column grids
- Desktop: full Netflix-style horizontal rows with scroll

