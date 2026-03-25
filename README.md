# 🧠 Synapse: The Outcome-Driven Knowledge Graph

## 📌 Overview

**Synapse** is an AI-powered, interactive learning platform that transforms flat, dense university syllabi into dynamic, gamified **Skill Trees**.

It bridges the gap between **academic theory** and **real-world industry application**, addressing the disconnect students often feel when studying complex foundational subjects.

---

## ⚙️ How It Works

### 🔹 1. Intelligent Extraction

* Users upload a syllabus (PDF/Text)
* Backend processes the content using an LLM
* Extracts:

  * Core academic topics
  * Prerequisite relationships
* Outputs a structured knowledge graph

---

### 🎮 2. Gamified Progression

* Curriculum is visualized as an **interactive graph**
* Topics behave like a **Skill Tree**
* Advanced nodes are **locked**
* Users must:

  * Attempt AI-generated micro-quizzes
  * Demonstrate understanding
* Only then can they unlock next concepts

---

### 🌉 3. The Industry Bridge

* Each topic is mapped to **real-world applications**
* Connects academic concepts → industry skills

**Examples:**

* *Lexical Analysis* → SDE (Data Parsing)
* *Predictive Modeling* → Data Science Roles

👉 This answers the key student question:
**“Why am I learning this?”**

---

## 🛠️ Tech Stack

### 🔹 Frontend

* Next.js
* React Flow (interactive graph visualization)
* Tailwind CSS

---

### 🔹 Backend

* FastAPI (Python)
* Asynchronous request handling

---

### 🔹 AI / ML

* LLM API (for:

  * Graph generation
  * Quiz creation)
* Strict JSON mode for structured output
* Semantic similarity matching for skill mapping

---

## 📊 Key Features

* 📄 Upload syllabus (PDF/Text)
* 🧠 AI-based topic extraction
* 🔗 Prerequisite graph generation
* 🎮 Gamified learning progression
* 🧩 Interactive skill tree visualization
* 🌉 Industry relevance mapping
* 📝 AI-generated quizzes

---

## 🚀 Impact

Synapse transforms learning from:
- ❌ Passive reading
- ❌ Rote memorization

into:
- ✅ Active understanding
- ✅ Outcome-driven learning
- ✅ Career-oriented education

By enforcing **“proof of knowledge”** and showing **real-world relevance**, Synapse creates a more engaging and meaningful learning experience.

---

## 🎥 Demo

👉 **Video Demo:**
[https://drive.google.com/file/d/17HoYdTF3LmJo1gU7qzaS0IlagU4w34eQ/view?t=54]

---

## 📂 Project Setup

### 🔹 Clone Repository

```
git clone https://github.com/your-username/Synapse-Graph.git
cd Synapse-Graph
```

---

### 🔹 Backend Setup

```
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

---

### 🔹 Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 💡 Future Enhancements

* 🧠 Advanced personalization using AI
* 📈 Learning analytics dashboard
* 🌍 Multi-domain syllabus support
* 🔐 User authentication & progress tracking
* ☁️ Cloud deployment (Vercel + Render)

---
