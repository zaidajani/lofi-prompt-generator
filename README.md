# NatureBreath 🍃

A lightweight, nature-inspired meditation guide that generates 1-minute guided breathing scripts based on any location or setting you provide.

## Features
- **Nature-Inspired Generation**: Powered by OpenAI GPT-4o-mini to create sensory-rich meditation scripts.
- **Calming UI**: Minimalist design with soft nature tones, smooth animations (Framer Motion), and glassmorphism.
- **Immediate Utility**: Single-click generation, easy "Copy to Clipboard" and "Regenerate" options.
- **Responsive Design**: Works beautifully on mobile and desktop.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS with CSS Variables
- **AI**: OpenAI GPT-4o-mini
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Setup Instructions

### 1. Prerequisites
- Node.js 18+ installed.
- An OpenAI API Key.

### 2. Installation
```bash
git clone <repository-url>
cd med
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 4. Running the App
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the result.

## Example GPT Prompt
The app uses the following base prompt logic:
> "You are a meditation guide. Generate a 1-minute guided breathing meditation script based on the location: {location}. The script should start with a grounding sentence, include sensory imagery specific to {location}, provide clear but gentle breathing instructions (4-4-4 rhythm), use a supportive tone, and avoid medical claims."

## License
MIT
