const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function getAiMessage(prompt) {
  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: "You are a calming wellness assistant. Keep responses short." },
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();
    
    // This line matches the structure you just saw in the terminal!
    if (data.choices && data.choices[0].message) {
      return data.choices[0].message.content;
    }
    
    throw new Error("Format mismatch");

  } catch (error) {
    console.error("Connection error:", error);
    return "I'm having trouble connecting, but remember: you are stronger than this moment.";
  }
}