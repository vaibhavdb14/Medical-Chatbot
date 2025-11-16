# 🧠 Local AI Chatbot using **Ollama** + **MedLlama2**

A fully local, privacy‑focused AI chatbot running **Ollama** and the **MedLlama2 medical model** on your own PC. No internet required, no API keys needed.

---

## 🚀 Features

* Runs entirely **offline** using Ollama
* Uses **MedLlama2**, a medically‑tuned LLM
* Simple terminal‑based interaction
* Privacy‑safe (no data leaves your device)
* Works on low‑spec PCs (with slower responses)

---

## 🛠️ Tech Stack

* **Ollama** (Local LLM runtime)
* **MedLlama2** model
* Windows 10/11 PC
* Command Prompt (CMD)

---

## 📥 Installation Guide

Follow these steps exactly.

### **1️⃣ Download & Install Ollama**

1. Visit the official site: [https://ollama.com/download](https://ollama.com/download)
2. Download **OllamaSetup.exe**
3. Run the installer
4. If it asks to install **Visual C++ Runtime**, click **YES**
5. Installation completes automatically

### **2️⃣ Verify Installation**

Open **CMD** and run:

```
ollama --version
```

If you see the version, Ollama is installed.

### **3️⃣ Download the Medical Model (MedLlama2)**

Run this in CMD:

```
ollama pull medllama2
```

This will take time depending on your internet speed.

### **4️⃣ Run the Model**

After download, start chatting:

```
ollama run medllama2
```

The model will load and you can ask medical questions.

---

### Example Response

![Chat Output](images/output1.png)

---

## 📂 Project Structure

```
📁 Local-Medical-Chatbot
│── README.md
│── images/
│   └── output1.png
│── backend/
│   ├── server.js
│── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── MedicalChatbot.png
│── index.html
│── package.json
```

---

## ⚠️ Important Notes

* MedLlama2 is **not a replacement for professional medical advice**
* It's slow on low-spec PCs (normal)
* Works best on 8GB+ RAM

---

## 🎯 Future Improvements

* Add a frontend UI (React/Next.js)
* Create a desktop app using Electron
* Add voice input/output

---

## 🤝 Contribution

Pull requests are welcome! If you want to add new features or improvements, feel free to contribute.

---

## 📜 License

MIT License – Free to use, modify, and share.

---

## ⭐ Support

If you found this helpful, please ⭐ the repo on GitHub!
