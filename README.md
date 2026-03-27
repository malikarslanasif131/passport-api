```markdown
# Passport API - Laravel + React.js Authentication Demo

**A complete full-stack demo showcasing secure API authentication using Laravel Passport (OAuth2) + React.js frontend.**

This project demonstrates how to build a modern SPA (Single Page Application) where the **React frontend** consumes a **Laravel API** protected by **Laravel Passport**. Users can register, login, view their profile (protected route), and logout — all with Bearer token authentication.

---

## 📌 What is Laravel Passport and Why Use It?

**Laravel Passport** is an official Laravel package that provides a **complete OAuth2 server implementation** out of the box.

### Why we use Passport in this project:
- **Secure token-based authentication** for APIs (no sessions needed)
- **Password Grant Tokens** — perfect for SPAs like React (simple username/password login)
- **Automatic token generation, expiry, and revocation**
- **Built-in protection** for routes using `auth:api` middleware
- **Scalable** — easily supports mobile apps, third-party clients, or microservices later
- **No need to write custom JWT/auth logic** from scratch (saves time and reduces security risks)

**In simple words**: Instead of manually creating tokens and handling security, Passport does everything securely and professionally. That's why it's the **standard choice** for Laravel API authentication in production apps.

---

## ✨ Features

- ✅ User Registration + Login
- ✅ Protected Profile page (only accessible with valid token)
- ✅ Logout (revokes the token from database)
- ✅ Token automatically attached to every request (Axios interceptor)
- ✅ Global auth state using React Context
- ✅ Clean, modern dark UI
- ✅ Fully responsive
- ✅ CORS configured for frontend-backend communication

---

## 🖼️ Screenshots

*(Create a `screenshots` folder in the root of your repo and add these images)*

![Login Screen](screenshots/login.png)  
**Login Page**

![Register Screen](screenshots/register.png)  
**Register Page**

![Profile Screen](screenshots/profile.png)  
**Protected Profile Page (after login)**

> **Tip**: Take clean screenshots of your running app (Login, Register, and Profile pages) and replace the links above.

---

## 🛠️ Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Backend     | Laravel + Laravel Passport + MySQL  |
| Frontend    | React.js (Vite) + Axios + React Router |
| Auth        | Laravel Passport (OAuth2 Password Grant) |
| Styling     | Inline modern dark theme (Tailwind-ready) |

---

## 🚀 Quick Start (Installation)

### 1. Clone the Repository
```bash
git clone https://github.com/malikarslanasif131/passport-api.git
cd passport-api
```

### 2. Backend Setup (Laravel)
```bash
# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Update .env with your database details
DB_DATABASE=passport_api
DB_USERNAME=root
DB_PASSWORD=

# Run migrations + install Passport
php artisan migrate
php artisan passport:install

# Publish CORS config (important for React)
php artisan config:publish cors
```

**Update `config/cors.php`**:
```php
'allowed_origins' => ['http://localhost:5173'],
```

**Start Laravel server**:
```bash
php artisan serve
# API Base URL: http://127.0.0.1:8000/api
```

### 3. Frontend Setup (React)
```bash
cd passport-frontend
npm install
npm run dev
# Frontend runs at: http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint            | Description                  | Protected |
|--------|---------------------|------------------------------|-----------|
| POST   | `/api/register`     | Register new user            | No        |
| POST   | `/api/login`        | Login & get Bearer token     | No        |
| GET    | `/api/profile`      | Get authenticated user       | Yes       |
| POST   | `/api/logout`       | Logout (revoke token)        | Yes       |

**How to test in Postman**:
- After login, copy the `token` from response
- Add header: `Authorization: Bearer <token>`

---

## 📁 Project Structure

```
passport-api/
├── app/
│   ├── Http/Controllers/AuthController.php
│   ├── Models/User.php
│   └── Providers/AppServiceProvider.php
├── routes/api.php
├── config/cors.php
├── passport-frontend/          ← React app
│   ├── src/
│   │   ├── api/auth.js
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/ (Login, Register, Profile)
│   │   └── App.jsx
│   └── public/
├── database/migrations/        ← Passport tables
└── README.md
```

---

## 🔑 How Authentication Works

1. User logs in → Laravel Passport issues a Bearer token
2. Token is saved in `localStorage`
3. Axios interceptor automatically adds `Authorization: Bearer <token>` to every request
4. Protected routes use `auth:api` middleware
5. Logout revokes the token from `oauth_access_tokens` table

---

## 🎯 Why This Project is Great for GitHub Demo

- Real-world Laravel + React integration
- Production-ready auth pattern (Passport)
- Clean, well-commented code
- Easy to deploy (Vercel + Laravel Forge / Vapor)
- Perfect for portfolio / job applications

---

## 🤝 Contributing

Feel free to open issues or pull requests to improve the project!

## 📄 License

MIT License — feel free to use this as a base for your own projects.

---

**Made with ❤️ using Laravel Passport + React.js**

*Star this repo if you found it helpful! ⭐*
```

**How to use this README:**

1. Copy everything above
2. Create a new file in your project root: `README.md`
3. Paste the content
4. Create a folder named `screenshots` in the root
5. Take 3 screenshots (Login, Register, Profile) and name them `login.png`, `register.png`, `profile.png`
6. Push to GitHub → your repo will look professional instantly!

Would you like me to also create a `.gitignore` file or a deployment guide (for Vercel + Laravel)? Just say the word!