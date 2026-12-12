# Om Medical Store – Website

## Run karne ke steps (VS Code)
1. Node.js (LTS) install karo: https://nodejs.org
2. Is folder ko VS Code mein kholo (File > Open Folder)
3. Terminal kholo (Ctrl + ` ) aur ye likho:

    npm install
    npm run dev

4. Browser mein kholo: http://localhost:5173
   (Phone par dekhna ho to terminal mein jo "Network" wala link aaye wo kholo, same WiFi par)

## Production build
    npm run build      (output: dist/ folder)

## GitHub Pages par live karna
    npm install -D gh-pages
    # package.json ke scripts mein add karo:
    #   "predeploy": "npm run build",
    #   "deploy": "gh-pages -d dist"
    # vite.config.js mein base ko "/REPO-NAME/" kar do
    npm run deploy

## Store ki details badalna
- Sab data src/OmMedicalStore.jsx ke upar wale hisse mein hai
- Medicines ki list: MEDS  (stock wala value: 1 = In Stock, 0 = On Order)
- DL No placeholder (UP/RBL/XXXX) ko asli licence number se badal do
