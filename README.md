# 🌍 Atlaso - React Web Application Using REST Countries API

A **React + Vite** application to explore country data using the [REST Countries API](https://restcountries.com). Features powerful filters, sleek UI components, and Firebase authentication.

## 🌐 Deployment

- 🔗 **Live Production (Hosted Application):** [atlaso.vercel.app](https://atlaso.vercel.app)
- 🛠️ **Development/Testing:** [atlaso-dev.vercel.app](https://atlaso-dev.vercel.app)

## ✨ Features
- 🔍 Search countries by name, region, language, country codes or currency
- 🌐 View detailed country information (flag, capital, population, area, etc.)
- 🔄 Filter by regions, languages, and more
- 🔐 Firebase Authentication (Login / Signup)
- 💻 Fully responsive and animated UI

## 🚀 Tech Stack
- **React** (with **Vite**)
- **JavaScript**
- **Firebase Auth**
- **ShadCN UI**
- **Tailwind CSS**
- **Lucide React** (icons)
- **Framer Motion**
- **Axios**
- **REST Countries API**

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
Create a `.env` file in the root directory and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4️⃣ Start the Development Server
```bash
npm run dev  # or pnpm run dev
```
Then open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 🛠 API Services

| Method | Description |
|--------|-------------|
| `getAllCountries(fields?)` | Fetch all countries (optionally select fields) |
| `getCountriesByName(name, fullText?, fields?)` | Search countries by name |
| `getCountriesByRegion(region, fields?)` | Filter by region |
| `getCountriesByCurrency(currency, fields?)` | Filter by currency |
| `getCountriesByCodes(codes, fields?)` | Get multiple countries by code |
| `getCountriesByLanguage(language, fields?)` | Filter by language |

All service calls handle API errors gracefully and use Axios for HTTP requests.
