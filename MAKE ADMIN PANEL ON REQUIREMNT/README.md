# Full Stack Node.js + EJS E-commerce Project (Normal CSS Edition)

This is a professional, clean Full Stack E-commerce web application with an Admin Dashboard and Product CRUD management. It uses custom **Normal CSS** layout styles (no external CSS framework) and plain-text credentials (no bcrypt).

---

## Installation & Setup Guide (Hindi + English)

### Step 1: Initialize Project
Project folder setup (npm initialization):
```bash
npm init -y
```

### Step 2: Install Required Packages
Required Node dependencies setup:
```bash
npm install express mongoose ejs express-session multer
npm install --save-dev nodemon
```

### Step 3: Create Folder Structure
Ensure you have the following directories:
* `config/`
* `controllers/`
* `middleware/`
* `models/`
* `public/css/` & `public/js/`
* `routes/`
* `uploads/` (Auto-generated on server start)
* `views/auth/`, `views/admin/`, `views/user/`

### Step 4: Configure MongoDB URI
1. Open [`config/db.js`](file:///c:/Users/ASUS/OneDrive/Desktop/node%20js/MAKE%20ADMIN%20PANEL%20ON%20REQUIREMNT/config/db.js).
2. Update the `MONGO_URI` constant with your local MongoDB path or MongoDB Atlas connection link.
   * Example: `const MONGO_URI = 'mongodb+srv://username:password@cluster.mongodb.net/dbname';`

### Step 5: Seed Default Admin Account
Run the seeder script to insert the default admin user with plain-text credentials:
```bash
npm run seed
```
* **Default Admin Email:** `admin@gmail.com`
* **Default Admin Password:** `admin123`
* **Default Admin Role:** `admin`

### Step 6: Start Server
Run the application:
* **Development mode (auto-reload):**
  ```bash
  npm run dev
  ```
* **Production mode:**
  ```bash
  npm start
  ```

Once started, open this URL in your web browser:
👉 [http://localhost:3000/products](http://localhost:3000/products)

---

## Key Project Features & Details

1. **Custom CSS Styling**: Hand-coded stylesheet for layout styling, grids, navigation, forms, responsive grids, and loading indicators without Bootstrap.
2. **Plain-Text Credentials**: Password hashing is omitted for maximum simplicity.
3. **Session-based Custom Flash**: Hand-coded middleware coordinates alerts rendering dynamically across templates without connect-flash.
4. **Delete Clean-up**: Native `fs.unlinkSync()` deletes the uploaded product image when a product is deleted or updated.
