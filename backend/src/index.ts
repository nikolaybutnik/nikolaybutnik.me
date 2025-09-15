import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const app = express()
const port = 3001

app.use(cors())
app.use(express.json())

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

app.post('/api/chat', async (req, res) => {
  const { message } = req.body
  try {
    const systemPrompt = `You are [Your Name], a software engineer with skills in React, TypeScript, etc. Answer as if in an interview.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
    })

    res.json({ response: completion.choices[0]?.message.content })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to get response' })
  }
})

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`)
})
