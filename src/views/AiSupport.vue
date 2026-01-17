<template>
  <div class="wellness-app">
    <div class="chat-card">
      <header class="chat-header">
        <div class="status-dot"></div>
        <h1>AI Wellness Companion</h1>
      </header>

      <div class="chat-display">
        <div class="msg ai">
          <div class="bubble">Hello. How are you feeling today? I'm here to listen and support you.</div>
        </div>

        <div v-if="lastUserPrompt" class="msg user">
          <div class="bubble">{{ lastUserPrompt }}</div>
        </div>

        <div v-if="aiMessage || loading" class="msg ai">
          <div class="bubble response">
            <span v-if="loading" class="loader"></span>
            <span v-else>{{ aiMessage }}</span>
          </div>
        </div>
      </div>

      <div class="input-container">
        <input 
          v-model="userMood" 
          @keyup.enter="handleGetMessage"
          placeholder="Share your thoughts..." 
          class="custom-input"
        />
        <button @click="handleGetMessage" :disabled="loading || !userMood" class="send-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
      
      <p class="disclaimer">Private & Confidential • AI-Generated Support</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getAiMessage } from '../services/aiService'

const userMood = ref('')
const lastUserPrompt = ref('')
const aiMessage = ref('')
const loading = ref(false)

const handleGetMessage = async () => {
  if (!userMood.value) return
  lastUserPrompt.value = userMood.value
  const currentPrompt = userMood.value
  userMood.value = ''
  loading.value = true
  
  try {
    aiMessage.value = await getAiMessage(currentPrompt)
  } catch (error) {
    aiMessage.value = "Take a slow breath. You are doing the best you can, and that is enough."
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.wellness-app {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  background-color: #f4f7f5; /* Light Mint Grey */
  font-family: 'Inter', system-ui, sans-serif;
}

.chat-card {
  width: 100%;
  max-width: 450px;
  background: white;
  height: 600px;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 50px rgba(0,0,0,0.05);
  border: 1px solid rgba(0,0,0,0.03);
  overflow: hidden;
}

.chat-header {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid #eee;
}

.status-dot {
  width: 10px;
  height: 10px;
  background: #84a98c; /* Sage Green */
  border-radius: 50%;
  box-shadow: 0 0 8px #84a98c;
}

.chat-header h1 { font-size: 1.1rem; color: #354f52; margin: 0; }

.chat-display {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: #fafcfb;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.msg { display: flex; width: 100%; }
.user { justify-content: flex-end; }
.ai { justify-content: flex-start; }

.bubble {
  max-width: 85%;
  padding: 14px 18px;
  font-size: 0.95rem;
  line-height: 1.5;
  border-radius: 20px;
}

.user .bubble {
  background: #52796f; /* Darker Sage */
  color: white;
  border-bottom-right-radius: 4px;
}

.ai .bubble {
  background: #ebf2ed;
  color: #354f52;
  border-bottom-left-radius: 4px;
}

.response {
  border: 1px solid #cad2c5;
  background: white !important;
}

.input-container {
  padding: 20px;
  display: flex;
  gap: 10px;
  background: white;
}

.custom-input {
  flex: 1;
  border: 1px solid #e0e0e0;
  padding: 12px 20px;
  border-radius: 30px;
  outline: none;
  background: #f8faf9;
  transition: border 0.3s;
}

.custom-input:focus { border-color: #84a98c; }

.send-btn {
  background: #52796f;
  color: white;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.send-btn:hover { transform: scale(1.05); background: #354f52; }
.send-btn:disabled { background: #cad2c5; }

.loader {
  width: 20px;
  height: 20px;
  border: 2px solid #84a98c;
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: rotation 1s linear infinite;
}

@keyframes rotation { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

.disclaimer {
  font-size: 0.7rem;
  color: #999;
  text-align: center;
  padding-bottom: 15px;
}
</style>