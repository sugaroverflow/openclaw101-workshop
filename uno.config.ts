import { defineConfig } from 'unocss'

export default defineConfig({
  theme: {
    colors: {
      pink: '#ff79c6',
      teal: '#56d4dd',
      blue: '#89b4fa',
      ink: '#f0f0ff',
      void: '#050508',
    },
  },
  shortcuts: {
    'bg-main': 'bg-[#050508] text-[#f0f0ff]',
    'text-main': 'text-[#f0f0ff]',
    'border-main': 'border-white/12',
    'text-accent': 'text-teal',
    'text-pop': 'text-pink',
    'text-sky': 'text-blue',
    'border-accent': 'border-teal/40',
    'border-pop': 'border-pink/40',
    'glow-teal': 'text-teal drop-shadow-[0_0_12px_rgba(86,212,221,0.45)]',
    'glow-pink': 'text-pink drop-shadow-[0_0_12px_rgba(255,121,198,0.45)]',
    'glow-blue': 'text-blue drop-shadow-[0_0_12px_rgba(137,180,250,0.45)]',
  },
  safelist: [
    'i-simple-icons-n8n',
    'i-simple-icons-ollama',
    'i-simple-icons-crewai',
    'i-simple-icons-langgraph',
    'i-simple-icons-deepseek',
    'i-simple-icons-openai',
    'i-simple-icons-qwen',
    'i-simple-icons-claude',
    'i-simple-icons-hostinger',
    'i-simple-icons-langchain',
    'i-logos-google',
    'i-logos-anthropic',
    'i-logos-openai-icon',
    'i-logos-microsoft-icon',
    'i-logos-telegram',
    'i-logos-discord-icon',
  ],
})
