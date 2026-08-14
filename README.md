# KhShop — E-commerce Final Project
React.js (Frontend) + Firebase (Backend: Auth + Firestore)

---

## 1. តើ Project នេះមានអ្វីខ្លះ?

- 🔑 ចុះឈ្មោះ / ចូលគណនី (Firebase Authentication)
- 🛒 មើលបញ្ជីទំនិញ + មើលលម្អិតទំនិញ (Firestore)
- 🧺 កន្ត្រកទំនិញ (Cart) — រក្សាទុកនៅក្នុងកុំព្យូទ័រ (localStorage)
- 💳 ការទូទាត់ប្រាក់ និងរក្សាទុកការកម្ម៉ង់ទៅ Firestore
- 📜 មើលប្រវត្តិការកម្ម៉ង់ផ្ទាល់ខ្លួន

រចនាសម្ព័ន្ធកូដ (Structure):
```
src/
  firebase.js          -> ការតភ្ជាប់ទៅ Firebase
  context/
    AuthContext.jsx     -> គ្រប់គ្រង Login state
    CartContext.jsx     -> គ្រប់គ្រងកន្ត្រក
  components/
    Navbar.jsx
    ProductCard.jsx
    ProtectedRoute.jsx  -> ការពារទំព័រដែលត្រូវការ Login
  pages/
    Home.jsx            -> បញ្ជីទំនិញ
    ProductDetail.jsx
    Login.jsx / Register.jsx
    Cart.jsx / Checkout.jsx
    OrderHistory.jsx
```

---

## 2. តម្រូវឲ្យតំឡើងមុន (Prerequisites)

- Node.js (ដំឡើងពី https://nodejs.org — ជ្រើសយក LTS version)
- គណនី Google (ដើម្បីបង្កើត Firebase Project)
- VS Code ឬ Code Editor ណាមួយ

---

## 3. បង្កើត Firebase Project (ជំហានៗ)

1. ចូល https://console.firebase.google.com
2. ចុច **Add project** → ដាក់ឈ្មោះ (ឧ. `khshop-final-project`) → បន្ត
3. បិទ Google Analytics បាន (មិនចាំបាច់) → ចុច **Create project**

### បើក Authentication
4. នៅក្នុង Project, ចុច **Build > Authentication** → **Get started**
5. ជ្រើសយក **Email/Password** → បើក (Enable) → Save

### បង្កើត Firestore Database
6. ចុច **Build > Firestore Database** → **Create database**
7. ជ្រើសយក **Start in test mode** (សម្រាប់ដំណាក់កាលអភិវឌ្ឍន៍) → ជ្រើសទីតាំង Server → Enable

   > ⚠️ ក្រោយពេលធ្វើ Project រួច គួរតែប្តូរទៅប្រើ Rules ដែលមានក្នុងឯកសារ `firestore.rules`
   > ដោយចូលទៅ **Firestore Database > Rules** ហើយចម្លងទៅដាក់ជំនួស រួច Publish។

### យក Config Keys
8. ចុច (⚙️) **Project settings** → រំកិលចុះក្រោមទៅ **Your apps** → ចុចរូប **</>** (Web)
9. ដាក់ឈ្មោះ App (ឧ. `khshop-web`) → **Register app**
10. Firebase នឹងបង្ហាញ Config object ដូចជា:
```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "khshop-xxx.firebaseapp.com",
  projectId: "khshop-xxx",
  storageBucket: "khshop-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```
   👉 **ចម្លងតម្លៃទាំងនេះទុក** នឹងត្រូវការនៅជំហានបន្ទាប់។

---

## 4. តំឡើង Project នៅលើកុំព្យូទ័រអ្នក

បើក Terminal នៅក្នុងថតឯកសារ Project (`ecommerce-app`) រួចវាយ:

```bash
npm install
```

បន្ទាប់មក **ចម្លងឯកសារ** `.env.example` ទៅជា **`.env`**:

```bash
cp .env.example .env
```

បើកឯកសារ `.env` ហើយបំពេញតម្លៃពី Firebase Config ដែលបានចម្លងខាងលើ:

```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=khshop-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=khshop-xxx
VITE_FIREBASE_STORAGE_BUCKET=khshop-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

---

## 5. ដំណើរការ Project

```bash
npm run dev
```

បើក Browser ទៅកាន់ `http://localhost:5173`

### ជំហានដំបូងក្នុង App:
1. ចុះឈ្មោះគណនីថ្មី (Register)
2. នៅទំព័រដើម (Home) បើមិនទាន់មានទំនិញ ចុចប៊ូតុង **"បញ្ចូលទំនិញគំរូ (Seed Sample Data)"** — វានឹងបញ្ចូលទំនិញគំរូ ៦ មុខទៅ Firestore ដោយស្វ័យប្រវត្តិ
3. សាកល្បងបញ្ចូលទំនិញទៅកន្ត្រក ហើយបញ្ជាទិញ
4. មើលការកម្ម៉ង់នៅទំព័រ **ការកម្ម៉ង់**

> ចំណាំ: ពេលចូល Order History ជាលើកដំបូង Firestore អាចនឹងបង្ហាញ Error ស្តីពី **"index required"** — នេះជារឿងធម្មតា។ គ្រាន់តែចុច Link ក្នុង Error message នោះ (វានឹងបើក Firebase Console ដោយស្វ័យប្រវត្តិ) ហើយចុច **Create Index**។ រង់ចាំ ១-២ នាទី រួច Refresh ទំព័រឡើងវិញ។

---

## 6. Build សម្រាប់ដាក់ដំណើរការជាក់ស្តែង (Deploy)

```bash
npm run build
```

ឯកសារនឹងបានចេញនៅក្នុងថត `dist/` — អាចយកទៅ Deploy លើ Firebase Hosting, Netlify, ឬ Vercel។

Deploy លើ Firebase Hosting:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # ជ្រើសយក dist ជា public folder
firebase deploy
```

---

## 7. គំនិតបន្ថែម ដើម្បីទទួលពិន្ទុខ្ពស់ (Extra features)

ប្រសិនបើអ្នកមានពេល សាកល្បងបន្ថែមមុខងារទាំងនេះ ដើម្បីធ្វើឲ្យ Project កាន់តែពេញលេញ:

- 🔍 Search / Filter ទំនិញតាមប្រភេទ (category)
- 🖼️ Upload រូបភាពទំនិញផ្ទាល់ខ្លួន ដោយប្រើ **Firebase Storage**
- 👨‍💼 ទំព័រ Admin សម្រាប់បន្ថែម/កែប្រែ/លុប ទំនិញ (ត្រូវការ role-based access)
- ⭐ Rating & Review សម្រាប់ទំនិញនីមួយៗ
- 📊 Dashboard បង្ហាញចំនួនការលក់ សម្រាប់ Admin
- 🔔 Toast notification ជំនួស `alert()`
- 💰 ភ្ជាប់ជាមួយ Payment Gateway (ABA PayWay, KHQR)

---

## 8. បញ្ហាទូទៅ (Troubleshooting)

| បញ្ហា | មូលហេតុ / ដំណោះស្រាយ |
|---|---|
| `Firebase: Error (auth/invalid-api-key)` | ត្រួតពិនិត្យឯកសារ `.env` ថាបានបំពេញត្រឹមត្រូវ ហើយ Restart `npm run dev` |
| ទំព័រទទេ គ្មានទំនិញបង្ហាញ | ចុច "Seed Sample Data" នៅទំព័រដើម ដើម្បីបញ្ចូលទិន្នន័យគំរូ |
| Error "The query requires an index" | ចុច Link ក្នុង Console Error ដើម្បីបង្កើត Index ស្វ័យប្រវត្តិ |
| Login មិនចូល | ត្រួតពិនិត្យថាបាន Enable "Email/Password" នៅក្នុង Firebase Authentication |
