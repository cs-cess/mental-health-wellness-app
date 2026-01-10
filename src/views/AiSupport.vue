<template>
  <div class="chat-container">
    <h2>AI Wellness Support</h2>
    <div class="chat-window">
      <div class="message bot-message">
        <p><strong>AI Guide:</strong> Hello! I am your wellness companion. How are you feeling today?</p>
      </div>
      <div class="message user-placeholder">
        <p><em>(Chat interface will be fully functional in Lab 3...)</em></p>
      </div>
    </div>
    <div class="input-area">
      <input type="text" placeholder="Type your message here..." disabled />
      <button disabled>Send</button>
    </div>
  </div>
</template>

<style scoped>
.chat-container {
  max-width: 600px;
  margin: 0 auto;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  background-color: #ffffff;
}
.chat-window {
  height: 300px;
  border: 1px solid #f0f0f0;
  margin-bottom: 20px;
  padding: 10px;
  background-color: #fafafa;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.message {
  padding: 10px;
  border-radius: 8px;
  max-width: 80% ;
}
.bot-message {
  background-color: #e8f5e9;
  align-self: flex-start;
}
.input-area {
  display: flex;
  gap: 10px;
}
input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  padding: 10px 20px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: not-allowed;
}
</style>