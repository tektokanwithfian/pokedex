# Pokedex Mobile Application

A React Native application built with Expo that allows users to browse and filter a list of Pokémon. This project serves as a demonstration of modern mobile development practices, including component-based architecture, hooks for state management and data fetching, and a clean, organized project structure.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (LTS version recommended)
- **pnpm Package Manager:** This project uses `pnpm` as its package manager. Install it globally via npm:
  ```sh
  npm install -g pnpm
  ```
- Expo Go app on your mobile device (for running on iOS or Android) or a configured emulator/simulator.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd _misc/pokedex
    ```

3.  **Install dependencies:**
    ```sh
    pnpm install
    ```

### Running the Application

-   **To start the development server:**
    ```sh
    pnpm start
    ```
    This will open the Expo developer tools in your browser. You can then scan the QR code with the Expo Go app on your phone or run the app on a connected emulator/simulator.

## Available Scripts

-   `pnpm start`: Runs the app in development mode with Expo.
-   `pnpm android`: Starts the app on a connected Android device or emulator.
-   `pnpm ios`: Starts the app on an iOS simulator.
-   `pnpm web`: Runs the app in a web browser.
-   `pnpm lint`: Lints the project files for code quality and style issues.
-   `pnpm reset-project`: Resets the project to a clean state (custom script).

## Project Structure

```
.
├── src
│   ├── components    # Reusable UI components
│   ├── constants     # Static data and theme configuration
│   ├── hooks         # Custom React hooks for shared logic
│   ├── interface     # API layer for communicating with the backend
│   ├── screens       # Top-level screen components
│   └── types         # TypeScript type definitions
...
```

## Architecture & Data Flow

### Core Data Fetching with TanStack Query

This project uses **TanStack Query (React Query)** as the foundational library for all server state management. It handles caching, background refetching, and request deduplication out of the box. Our custom data-fetching hooks (`useSearch`, `useSearchPaginate`, `useAggregate`) are lightweight wrappers around TanStack Query's core `useQuery` and `useInfiniteQuery` hooks. This provides a consistent, declarative, and highly performant way to manage data throughout the application.

### Custom Hooks & API Usage

#### `useSearchPaginate`

A hook for fetching and managing paginated data. It is built on `useInfiniteQuery`.

**Example Usage:**
```tsx
import { useSearchPaginate } from '@/src/services/hooks/use-fetch-paginate';

function PokemonList({ params }) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
  } = useSearchPaginate<Pokemon>(params);

  const pokemons = data?.pages.flatMap((page) => page.items) || [];

  // Render the list, call fetchNextPage on end reached, etc.
}
```

#### `useImage`

A hook that resolves a storage key (e.g., an S3 object path) into a temporary, signed URL for rendering.

**Example Usage:**
```tsx
import { useImage } from '@/src/services/hooks/use-image';
import { Image } from 'expo-image';

function PokemonCard({ pokemon }) {
  const { data: signedUrl, isLoading } = useImage({ key: pokemon.imageUrl });

  if (isLoading) return <ActivityIndicator />;

  return <Image source={{ uri: signedUrl }} style={styles.image} />;
}
```

#### Backend Search API (`/interface/api.ts`)

The functions in `api.ts` are designed to be flexible for constructing complex queries.

**Fetching a Filtered List:**
To fetch a list of Pokémon with an attack greater than 50, sorted by name:
```ts
import { get } from '@/src/services/interface/api';

const params = {
  name: 'pokemon',
  paging: { limit: 12, page: 1 },
  query: {
    filter: 'attack:>=50',
    order: 'name:asc',
  },
};

const { result } = await get<Pokemon>(params);
```

**Aggregating Data:**
To get the minimum and maximum HP values for a slider:
```ts
import { aggregate } from '@/src/services/interface/api';

const params = {
  name: 'pokemon',
  query: {
    facet: {
      by: 'hp', // The field to aggregate
    },
  },
};

const { result } = await aggregate(params);
// result.facet[0].stats.min will be the minimum HP
// result.facet[0].stats.max will be the maximum HP
```

## Key Technologies

-   **Framework:** [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
-   **Routing:** [Expo Router](https://docs.expo.dev/router/introduction/)
-   **Data Fetching & State Management:** [TanStack Query](https://tanstack.com/query/latest)
-   **HTTP Client:** [Axios](https://axios-http.com/)
-   **UI Components:** Custom components, with icons from [Lucide React Native](https://lucide.dev/)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Linting:** [ESLint](https://eslint.org/)
