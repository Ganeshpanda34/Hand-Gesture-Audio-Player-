from fastapi import APIRouter, HTTPException
import os
import random
from urllib.parse import quote

router = APIRouter()

@router.get("/random-audio")
async def get_random_audio():
    assets_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "assets")
    files = [f for f in os.listdir(assets_dir) if f.endswith(".mp3")]
    
    if not files:
        raise HTTPException(status_code=404, detail="No audio files found")
    
    # Just pick the first one (should be the one user provided)
    # or random if they add more later.
    random_file = random.choice(files)
    
    # URL encode the filename to handle spaces and special characters
    encoded_filename = quote(random_file)
    
    # Return the URL path to the file
    return {"url": f"http://localhost:8000/assets/{encoded_filename}"}
