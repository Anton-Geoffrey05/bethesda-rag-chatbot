from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from chatbot import ask_bethesda

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def home():
    return {
        "message": "Bethesda AI Running"
    }

@app.post("/chat")
def chat(request: ChatRequest):

    answer = ask_bethesda(
        request.message
    )

    return {
        "response": answer
    }