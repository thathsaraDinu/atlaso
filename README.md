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


## 🧩 Challenges & Solutions

### 🔎 Lack of Unique Identifier for Country Lookup  
**Challenge:** The API didn’t offer a direct query endpoint like \`/country?id=xyz\`, making individual country lookups via routing difficult.  
**Solution:** Implemented modal dialog boxes to display country details (e.g., culture, currency, codes) within the same page, maintaining user context and improving UX.

---

### ⚠️ Error Response Handling  
**Challenge:** The API returned generic error responses (e.g., for invalid input or unsupported parameters), which weren’t always informative.  
**Solution:** Handled backend route errors gracefully in the frontend by showing clear, user-friendly status messages instead of relying solely on the API responses.

---

### 📱 Responsive UI Design  
**Challenge:** Ensuring the UI remained consistent and functional across various screen sizes.  
**Solution:** Leveraged Tailwind CSS utility classes and regularly tested responsiveness across devices to ensure seamless layout adaptability.

---

### 🧪 Testing Setup in Vite Project  
**Challenge:** Integrating Jest into a Vite app required additional setup (e.g., Babel), complicating the testing process unnecessarily.  
**Solution:** Switched to **Vitest**, which offers native Vite compatibility, faster performance, and simpler setup—ideal for this project.

---

### 🧠 Complex API Response Structures  
**Challenge:** The API returned large, nested, and sometimes inconsistent objects (e.g., for languages, currencies, translations), complicating data access.  
**Solution:** Used utility functions and optional chaining to safely extract and display the required values, ensuring resilience against unexpected data shapes.

