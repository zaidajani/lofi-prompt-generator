import { OpenAI } from 'openai';
import { NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert communicator who excels at explaining complex scientific and legal concepts to children (aged 8-10). Use simple metaphors, avoid jargon, and maintain a friendly, engaging tone. Keep the explanation concise but accurate.',
        },
        {
          role: 'user',
          content: `Rewrite the following paragraph so an 8-year-old can easily understand it. Use simple words and helpful analogies: \n\n"${text}"`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const simplifiedText = response.choices[0].message.content;

    return NextResponse.json({ simplifiedText });
  } catch (error) {
    console.error('Error simplifying text:', error);
    return NextResponse.json(
      { error: 'Failed to simplify text. Please try again.' },
      { status: 500 }
    );
  }
}
