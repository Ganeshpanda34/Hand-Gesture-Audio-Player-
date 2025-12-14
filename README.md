# Hand Gesture Audio Player 🎵🖐️

A futuristic web application that detects hand gestures in real-time using your webcam and plays random audio feedback. Built with a modern tech stack, this project demonstrates the power of computer vision on the web.

**Proudly Created by Ganesh** 🚀

## ✨ Features

- **Real-time Hand Tracking**: Uses MediaPipe to detect hand landmarks with high precision.
- **Gesture Recognition**: Identifies "Open Palm" and "Closed Fist" (and more) to trigger actions.
- **Dynamic Audio**: Plays random audio clips generated via Google Text-to-Speech (gTTS).
- **Modern UI**: A sleek, responsive interface built with React and Tailwind CSS.
- **Instant Feedback**: Visual and auditory cues for every interaction.

## 🛠️ Tech Stack

### Frontend

- **React 19**: The library for web and native user interfaces.
- **Vite**: Next Generation Frontend Tooling for blazing fast builds.
- **Tailwind CSS 4**: A utility-first CSS framework for rapid UI development.
- **MediaPipe**: For efficient on-device machine learning (Hand tracking).
- **React Webcam**: For easy webcam integration.

### Backend

- **FastAPI**: A modern, fast (high-performance) web framework for building APIs with Python.
- **Uvicorn**: An ASN1 server implementation, using uvloop and httptools.
- **gTTS (Google Text-to-Speech)**: Python library and CLI tool to interface with Google Translate's text-to-speech API.

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- **Node.js**: (v18 or higher)
- **Python**: (v3.8 or higher)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd hand-gesture-audio-player
   ```

2. **Backend Setup**
   Navigate to the backend directory and install dependencies:

   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Frontend Setup**
   Open a new terminal, navigate to the frontend directory and install dependencies:

   ```bash
   cd frontend
   npm install
   ```

## 🏃‍♂️ Usage

### Running the Application (Concurrent Mode)

The project includes a script to run both backend and frontend concurrently from the root directory:

```bash
# From the root directory (hand-gesture-audio-player)
npm run dev
```

*Note: This requires `concurrently` to be installed in the root `package.json`.*

### Running Manually

**Terminal 1 (Backend):**

```bash
cd backend
python -m uvicorn main:app --reload
```

The API will start at `http://127.0.0.1:8000`.

**Terminal 2 (Frontend):**

```bash
cd frontend
npm run dev
```

The application will act accessible at the URL provided by Vite (usually `http://localhost:5173`).

### How to Use

1. Allow the browser permission to access your webcam.
2. Show your hand to the camera.
3. Make an **Open Palm** gesture to trigger an audio response.
4. Experiment with different distances and lighting!

## 📂 Project Structure

```
hand-gesture-audio-player/
├── backend/            # FastAPI Server
│   ├── app/            # Application logic
│   ├── assets/         # Generated audio files
│   ├── main.py         # Entry point
│   └── requirements.txt
├── frontend/           # React Application
│   ├── src/            # Source code (Components, Hooks)
│   ├── index.html      # Entry HTML
│   └── vite.config.js  # Vite config
├── package.json        # Root scripts
└── README.md           # Documentation
```

## 🤝 Contributing

Contributions are always welcome! Please check out the contribution guidelines.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
**Built with ❤️ by Ganesh**
