# 🩺 AI Doctor Bot

An AI-powered Medical Question Answering System that provides concise and understandable responses to health-related questions using a fine-tuned FLAN-T5 model.

> ⚠️ Disclaimer: This project is for educational and research purposes only. It does not replace professional medical advice, diagnosis, or treatment.

---

## 📌 Overview

AI Doctor Bot is a healthcare-focused conversational AI system designed to answer medical questions in simple and easy-to-understand language.

The model is fine-tuned on a large medical Question-Answer dataset and can assist users by providing relevant medical information related to symptoms, diseases, treatments, medications, and general healthcare topics.

---

## 🎯 Problem Statement

Medical information is often difficult to understand and requires searching through multiple sources.

This project aims to:

- Provide quick medical information
- Generate human-friendly answers
- Improve accessibility to healthcare knowledge
- Demonstrate the use of NLP and Large Language Models in healthcare

---

## 🚀 Features

✅ Medical Question Answering

✅ Fine-Tuned FLAN-T5 Model

✅ Natural Language Understanding

✅ FastAPI Backend

✅ REST API Support

✅ Real-Time Response Generation

✅ Healthcare Knowledge Assistance

---

## 🏗️ System Architecture

User Question
↓
FastAPI Backend
↓
Fine-Tuned FLAN-T5 Model
↓
Generated Medical Answer
↓
User Response

---

## 🛠️ Tech Stack

### Programming Language

- Python

### Machine Learning & NLP

- Transformers
- Hugging Face
- FLAN-T5
- PEFT (LoRA)
- PyTorch

### Backend

- FastAPI
- Uvicorn

### Data Processing

- Pandas
- NumPy

### Development Tools

- Google Colab
- VS Code
- Git
- GitHub

---

## 📂 Dataset

The model was trained on a medical Question-Answer dataset containing healthcare-related information including:

- Diseases
- Symptoms
- Treatments
- Medications
- Preventive Care
- Medical Conditions

Dataset Format:

```json
{
  "source": "What are symptoms of diabetes?",
  "target": "Common symptoms include increased thirst, frequent urination, and fatigue."
}
```

---

## ⚙️ Model Training

Base Model:

- google/flan-t5-small

Training Techniques:

- Transfer Learning
- Instruction Fine-Tuning
- LoRA Fine-Tuning
- Sequence-to-Sequence Learning

---

## 📊 Evaluation Metrics

The model was evaluated using:

- Exact Match Accuracy
- ROUGE-L Score

### Results

| Metric | Score |
|----------|---------|
| Exact Match Accuracy | 15.2% |
| ROUGE-L | 0.43 |

The model generates contextually relevant answers despite the complexity of open-ended medical question answering.

---

## 📁 Project Structure

```text
AI-Doctor-Bot/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── model/
│   ├── tokenizer/
│   ├── checkpoints/
│   └── saved_model/
│
├── dataset/
│   └── doctorbot_data.jsonl
│
├── notebooks/
│   └── training.ipynb
│
├── README.md
└── requirements.txt
```

## 🔮 Future Improvements

- Streamlit Web Application
- Medical Chat Interface
- Voice-Based Interaction
- Multilingual Support
- RAG-Based Medical Knowledge Retrieval
- Improved Fine-Tuning with Larger Medical Datasets


## ⭐ Project Highlights

- Fine-Tuned FLAN-T5 for Medical QA
- Built End-to-End NLP Pipeline
- FastAPI Deployment
- Medical Domain Knowledge System
- Healthcare AI Application
