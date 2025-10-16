# Fullstack Application Setup

A lightweight, modern fullstack web application boilerplate featuring React 19 with TypeScript and Tailwind CSS on the frontend, powered by a high-performance FastAPI backend. Perfect for rapid prototyping and building scalable web applications.

## 📋 Project Structure

```
.
├── client/                 # Frontend (React + TypeScript + Vite)
├── server/                 # Backend (FastAPI)
└── install.sh             # Automated setup script
```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **ESLint** - Code linting

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **CORS Middleware** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Python 3.11 or higher
- npm or yarn

### Automated Installation

Run the installation script to set up both client and server:

```bash
chmod +x install.sh
./install.sh
```

This script will:
1. Install client dependencies using npm
2. Create a Python virtual environment
3. Install server dependencies

### Manual Installation

#### Client Setup

```bash
cd client
npm install
```

#### Server Setup

```bash
cd server
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## 💻 Running the Application

### Start the Backend Server

```bash
cd server
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn main:app --reload --port 5001
```

The API will be available at `http://localhost:5001`

### Start the Frontend Development Server

```bash
cd client
npm run dev
```

The application will be available at `http://localhost:5173`

## 📡 API Endpoints

- `GET /` - Returns a welcome message
- `GET /health` - Health check endpoint

## 🔧 Development

### Client Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Server Development

The FastAPI server runs with auto-reload enabled during development. Make changes to `main.py` and the server will automatically restart.

## 🌐 CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:5173` (Vite dev server)

To add more origins, edit the `allow_origins` list in `server/main.py`.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

Hanumant Jain

---

**Note**: Make sure both the frontend and backend servers are running for the application to work correctly.

