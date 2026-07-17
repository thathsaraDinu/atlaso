# 🌍 Atlaso - React Web Application Using REST Countries API

A modern, feature-rich **React + Vite** application designed to explore comprehensive country data using the [REST Countries API](https://restcountries.com). Atlaso provides an intuitive interface for discovering information about 250+ countries and territories worldwide, with powerful filtering capabilities, sleek UI components, and secure Firebase authentication.

## 🌐 Deployment

- 🔗 **Live Production:** [atlaso.vercel.app](https://atlaso.vercel.app)
- 🛠️ **Development Environment:** [atlaso-dev.vercel.app](https://atlaso-dev.vercel.app)

## ✨ Features

### 🔍 Search & Discovery
- **Smart Search**: Search countries by name with real-time filtering
- **Advanced Filters**: Filter countries by region, language, currency, or country codes
- **Quick Access**: Browse all countries in a responsive grid layout

### 📊 Country Information
- **Comprehensive Data**: View detailed information including:
  - Flag images (PNG & SVG formats)
  - Population statistics
  - Geographic area
  - Capital cities
  - Official and common names
  - ISO country codes
  - Spoken languages
  - Currencies with symbols
  - Interactive maps (Google Maps & OpenStreetMap)

### 🎨 User Experience
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between light and dark modes
- **Smooth Animations**: Beautiful transitions using Framer Motion
- **Interactive UI**: Modern components built with ShadCN UI
- **Particle Effects**: Dynamic background with tsparticles

### 🔐 Authentication
- **Firebase Auth**: Secure login and signup functionality
- **Protected Routes**: Certain features require authentication
- **User Session Management**: Persistent authentication state

### 🧪 Testing
- **Unit Tests**: Comprehensive test coverage with Vitest
- **Testing Library**: React Testing Library integration
- **Test Files**: Pre-configured tests for key components

---

## 📦 Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/SE1020-IT2070-OOP-DSA-25/af-2-thathsaraDinu.git
cd af-2-thathsaraDinu
```

### 2️⃣ Install Dependencies
```bash
npm install  # or pnpm install
```

### 3️⃣ Set Up Environment Variables
Create a `.env` file in the root directory and add your Firebase and REST Countries API configuration:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# REST Countries API Configuration
VITE_REST_COUNTRIES_API_KEY=your_rest_countries_api_key
```

**Important CORS Configuration**: The REST Countries API v5 requires you to add allowed hostnames for your API key to work from browser-side requests. You must add the following hostnames to your API key's allowed hostnames on the [REST Countries API Keys page](https://restcountries.com/):

- **Development**: `localhost` (for local development)
- **Production**: `atlaso.vercel.app` (for the live production site)
- **Development**: `atlaso-dev.vercel.app` (for the development environment)

Enter hostnames only, without protocol, port, or path (e.g., `localhost`, `atlaso.vercel.app`).

### 4️⃣ Start the Development Server
```bash
npm run dev  # or pnpm run dev
```
Then open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## � Tech Stack

### Frontend Framework
- **React 19**: Modern React with latest features
- **Vite 6**: Fast build tool and development server
- **React Router DOM 7**: Client-side routing with protected routes

### UI & Styling
- **Tailwind CSS 4**: Utility-first CSS framework
- **ShadCN UI**: Pre-built, customizable UI components
- **Radix UI**: Headless UI primitives for accessibility
- **Lucide React**: Beautiful, consistent icon library
- **Framer Motion**: Production-ready motion library for React
- **next-themes**: Dark/light mode theming
- **tsparticles**: Interactive particle effects

### State Management & Data
- **React Context API**: Authentication and theme state management
- **Axios**: HTTP client for API requests
- **REST Countries API**: Comprehensive country data source

### Authentication
- **Firebase 11**: Authentication service (Email/Password)

### Form Handling
- **React Hook Form**: Performant form library
- **Zod**: Schema validation
- **@hookform/resolvers**: Validation integration

### Testing
- **Vitest**: Fast unit testing framework
- **React Testing Library**: Component testing utilities
- **jsdom**: DOM implementation for testing

### Analytics & Deployment
- **Vercel Analytics**: Performance monitoring
- **Vercel**: Cloud deployment platform

---

## � API Services

| Method | Description |
|--------|-------------|
| `getAllCountries(fields?)` | Fetch all countries (optionally select fields) |
| `getCountriesByName(name, fullText?, fields?)` | Search countries by name |
| `getCountriesByRegion(region, fields?)` | Filter by region |
| `getCountriesByCurrency(currency, fields?)` | Filter by currency |
| `getCountriesByCodes(codes, fields?)` | Get multiple countries by code |
| `getCountriesByLanguage(language, fields?)` | Filter by language |

All service calls handle API errors gracefully and use Axios for HTTP requests.

**Default Fields**: The service optimizes API calls by requesting only essential fields (name, flags, cca2, region, population, capital, area, languages, currencies, maps) to reduce response size and improve performance.

---

## 📁 Project Structure

```
atlaso/
├── public/                 # Static assets
├── src/
│   ├── __tests__/          # Test files
│   ├── assets/             # Images and fonts
│   ├── components/         # React components
│   │   ├── ui/            # ShadCN UI components
│   │   ├── CountryCard.jsx
│   │   ├── CountryCardGrid.jsx
│   │   ├── CountryDetailDialog.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   └── ...
│   ├── contexts/           # React Context providers
│   │   ├── auth/          # Authentication context
│   │   └── theme/         # Theme context
│   ├── pages/              # Page components
│   │   ├── auth/          # Login/Register pages
│   │   ├── home/          # Home page
│   │   ├── filter-page/   # Advanced filtering
│   │   ├── codes/         # Search by country codes
│   │   ├── currency-page/ # Filter by currency
│   │   └── languages-page/ # Filter by language
│   ├── services/           # API services
│   │   └── countriesService.js
│   ├── App.jsx             # Main app component
│   ├── Routes.jsx          # Route configuration
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── .gitignore
├── components.json         # ShadCN UI configuration
├── eslint.config.js        # ESLint configuration
├── index.html
├── jsconfig.json
├── package.json
├── pnpm-lock.yaml
├── vite.config.js
└── vercel.json            # Vercel deployment config
```

---

## 🎯 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server (http://localhost:5173) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code linting |
| `npm run test` | Run Vitest unit tests |

---

## 🌐 Application Routes

| Route | Description | Authentication |
|-------|-------------|----------------|
| `/` | Home page with hero and country list | Public |
| `/login` | User login | Public (redirects if authenticated) |
| `/register` | User registration | Public (redirects if authenticated) |
| `/filter` | Advanced country filtering | Protected |
| `/code` | Search by country codes | Protected |
| `/language` | Filter by language | Protected |
| `/currency` | Filter by currency | Protected |

---

## 🎨 Key Components

### Layout Components
- **Layout**: Main layout wrapper with navbar and footer
- **Navbar**: Navigation with theme toggle and authentication status
- **Footer**: Application footer with links

### Country Components
- **CountryCard**: Individual country card with flag and basic info
- **CountryCardGrid**: Grid layout for displaying multiple countries
- **CountryDetailDialog**: Modal with comprehensive country information
- **CountryListHome**: Home page country list with search

### Feature Components
- **Hero**: Landing page hero section with search
- **RegionFilter**: Filter countries by geographic region
- **ThemeToggle**: Dark/light mode switcher
- **Particles**: Animated particle background effect

---

## 🧪 Testing

The application includes unit tests for key components. Run tests with:

```bash
npm run test
```

Test files are located in `src/__tests__/` and use:
- **Vitest**: Test runner
- **React Testing Library**: Component testing utilities
- **jsdom**: DOM environment

---

## 📝 Development Notes

- **Package Manager**: The project uses `pnpm` by default (see `pnpm-lock.yaml`), but `npm` is also supported
- **Build Tool**: Vite provides fast HMR and optimized production builds
- **Code Style**: ESLint is configured for code quality and consistency
- **Component Library**: ShadCN UI components are customizable and located in `src/components/ui/`
- **API Optimization**: The service layer implements field filtering to reduce API response size

---

## 📄 License

Please refer to the repository for licensing information.
