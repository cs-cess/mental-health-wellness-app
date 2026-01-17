import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 1. Import the fallback messages for the test
import { fallbackMessages } from './services/fallbackMessages'

const app = createApp(App)

app.use(router)

app.mount('#app')

// --- ACTIVITY 5 TEST ---
import { getAiMessage } from './services/aiService'

getAiMessage("I am feeling very anxious").then(response => {
  console.log("AI SERVICE TEST RESULT:", response)
})