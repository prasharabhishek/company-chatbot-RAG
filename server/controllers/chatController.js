import { answerQuestion } from '../services/chatService.js';

export async function handleChat(req, res) {
  try {
    const { question } = req.body;

    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const result = await answerQuestion(question.trim());
    res.status(200).json(result);
  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({ error: 'Failed to generate an answer' });
  }
}
