# 🧞 Genie Console

A lightweight, beginner-friendly AI assistant interface built with Node.js, HTML, and CSS. No API keys required. Just clone, install, and start chatting.

---

## 🚀 Features

- 💬 Chat with Genie
- 🔍 Search past prompts and responses
- 🕘 View chat history grouped by day

----------------------------------------------------------------------------------------------

## 📦 Installation

### 1. Clone the repo

```bash
git clone https://github.com/kohirkar1502/Genie.git
cd Genie



✅ Step 1: Install Required Tools
1.1 Install Node.js
Go to: https://nodejs.org

Download the LTS version for Windows

Run the installer → Keep default options → Finish installation

1.2 Install Ollama
Go to: https://ollama.com/download

Download the Windows installer

Install it (it will add Ollama to your system PATH)

Step 2: Run the LLM (Mistral) with Ollama
2.1 Open Command Prompt
Press Win + R, type cmd, hit Enter

2.2 Run this command:
ollama run gemma:2b
The first time, it will download the model (~4GB), then load it

Keep this window open — it’s your running AI model

Step 3: Run the Backend Server (Node.js)
3.1 Open a New Command Prompt
Navigate to the project folder:
cd path\to\your\extracted\my-local-llm
Example:
cd C:\Users\YourName\Documents\my-local-llm
3.2 Install Node Packages
npm install
npm init -y
✅ This creates a basic package.json file that npm needs.
npm install express cors body-parser node-fetch
✅ This installs the server dependencies.
3.3 Start the Server
node server.js
✅ It will say: Server running on http://localhost:3000

4.python -m http.server 5500(Optional, if you installed python.3.10 or more)

Step 5: Open the Web Interface
Go to your extracted folder

Double-click index.html — it opens in your browser

You’ll see a textbox and “Ask” button

Type a prompt (e.g., What is the capital of France?)

Press Ask

✅ See the response from your own local AI assistant!