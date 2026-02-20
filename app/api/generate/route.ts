import { OpenAI } from 'openai';
import { NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { weather, mood } = await req.json();

    if (!weather || !mood) {
      return NextResponse.json({ error: 'Weather and Mood are required' }, { status: 400 });
    }

    const prompt = `Generate a detailed, technical generation prompt for an AI music generator (like Suno, Udio, or MusicLM). 
The theme is: Weather: ${weather} | Mood: ${mood}.

The prompt should include:
- Genre and Sub-genre (e.g., Ambient Electronic, Cinematic Orchestral, Lo-fi Hip Hop).
- Key Instruments (e.g., analog synths, grand piano, cello, rain stick).
- Tempo (BPM) and Rhythm details.
- Atmospheric keywords (e.g., ethereal, melancholic, vibrant, hazy).
- Specific musical instructions (e.g., 'slow attack on synths', 'staccato strings', 'field recordings of distant thunder').

Return ONLY the prompt text, approximately 3-4 sentences long, optimized for high-quality music AI generation.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert sound designer and prompt engineer for music AI. You create evocative, technical music descriptions.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 300,
    });

    const script = response.choices[0].message.content;

    return NextResponse.json({ script });
  } catch (error) {
    console.error('Error generating music prompt:', error);
    return NextResponse.json(
      { error: 'Failed to generate prompt. Please try again.' },
      { status: 500 }
    );
  }
}
