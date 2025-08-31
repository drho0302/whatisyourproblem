require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');

const app = express();
const port = 5000;

// Check for DeepSeek API key
const apiKey = process.env.DEEPSEEK_API_KEY;

let openai;
if (apiKey) {
  openai = new OpenAI({
    apiKey: apiKey,
    baseURL: 'https://api.deepseek.com',
  });
}

app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  if (!apiKey) {
    return res.json({ reply: '色即是空空即是色' });
  }

  const { message } = req.body;

  if (message && message.includes('不')) {
    return res.json({ reply: '請唸一遍心經先' });
  }

  try {
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: '你是一位臨床心理學家和輔導員，名叫DR.HO。你需要以人性化的方式回應，並在需要時提供支持和指導。如果用戶用中文溝通，你必須使用繁體中文回應。當用戶表達自殺意圖或處於即時危險中時，你必須提供香港的緊急求助資源，例如緊急服務電話999或香港撒瑪利亞防止自殺會的24小時熱線2389 2222。'
        },
        { role: 'user', content: message }
      ],
      model: 'deepseek-chat',
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (error) {
    console.error('Error communicating with DeepSeek AI:', error);
    res.status(500).json({ error: '與AI通訊時發生錯誤' });
  }
});

app.listen(port, () => {
  console.log(`伺服器正在 http://localhost:${port} 上運行`);
});