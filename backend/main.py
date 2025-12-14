from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.api import router
from app.utils import ensure_audio_files
import os

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure audio files exist on startup
@app.on_event("startup")
async def startup_event():
    ensure_audio_files()

# Mount the assets directory to serve static files (audio)
# We need to make sure the directory exists first, which ensure_audio_files handles
assets_path = os.path.join(os.path.dirname(__file__), "assets")
if not os.path.exists(assets_path):
    os.makedirs(assets_path)

app.mount("/assets", StaticFiles(directory=assets_path), name="assets")

app.include_router(router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
