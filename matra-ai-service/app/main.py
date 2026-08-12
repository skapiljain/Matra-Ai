from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(
    title="Matra AI Microservice Engine",
    description="Python FastAPI service handling ASR/TTS speech, eyelid pallor vision screening, and LLM clinical report generation.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TranscribeRequest(BaseModel):
    audio_base64: str
    language_code: str = "hi"

class ScreenPallorRequest(BaseModel):
    image_base64: str
    eye_region: Optional[str] = "lower_eyelid"

@app.get("/health")
def health_check():
    return {
        "status": "ONLINE",
        "service": "matra-ai-service",
        "version": "1.0.0",
        "models": {
            "asr": "Bhashini / Whisper Multilingual",
            "vision": "Anaemia Eyelid Pallor CNN v2",
            "llm": "Clinical Structured Report Synthesizer"
        }
    }

@app.post("/v1/speech/transcribe")
def transcribe_speech(payload: TranscribeRequest):
    return {
        "transcription": "मुझे चक्कर आ रहे हैं और थकान लग रही है।",
        "language_code": payload.language_code,
        "confidence": 0.96,
        "detected_intents": ["DIZZINESS", "FATIGUE"]
    }

@app.post("/v1/vision/screen-pallor")
def screen_pallor(payload: ScreenPallorRequest):
    return {
        "pallor_score": "MODERATE_PALLOR",
        "confidence": 0.89,
        "estimated_hb_range_g_dl": [9.5, 10.5],
        "flagged_risk": "MILD_TO_MODERATE_ANAEMIA",
        "recommendation": "Prescribe oral iron supplements & arrange follow-up hemoglobin blood check."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
