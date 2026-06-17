from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import torch
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
from peft import PeftModel
import os

app = FastAPI()

# ✅ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_MODEL_DIR = "Major_project_model/google_flan-t5-small"
LORA_DIR = "Major_project_model/lora_weights"

device = "cuda" if torch.cuda.is_available() else "cpu"

tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL_DIR, local_files_only=True)
base_model = AutoModelForSeq2SeqLM.from_pretrained(BASE_MODEL_DIR, local_files_only=True)

if os.path.exists(LORA_DIR):
    model = PeftModel.from_pretrained(base_model, LORA_DIR, local_files_only=True)
else:
    model = base_model

model.to(device)
model.eval()

class Question(BaseModel):
    question: str

@app.post("/predict")
def predict(req: Question):
    prompt = f"Answer clearly:\nQuestion: {req.question}\nAnswer:"
    inputs = tokenizer(prompt, return_tensors="pt").to(device)

    with torch.no_grad():
        output = model.generate(**inputs, max_length=128)

    answer = tokenizer.decode(output[0], skip_special_tokens=True)

    return {
        "answer": answer
    }

@app.get("/")
def root():
    return {"status": "DoctorBot backend is running"}
