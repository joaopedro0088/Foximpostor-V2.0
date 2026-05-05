import { GameWord } from "./types";

export const INITIAL_CATEGORIES = [
  "Objetos 📦",
  "Marvel 🦸",
  "Comida 🍕",
  "Lugares 🌍",
  "Profissões 💼",
  "Animais 🦊"
];

export const DEFAULT_WORDS: Record<string, GameWord[]> = {
  "Objetos 📦": [
    { word: "Cadeira", hint: "Serve para sentar", category: "Objetos 📦", difficulty: "facil" },
    { word: "Relógio", hint: "Marca o tempo", category: "Objetos 📦", difficulty: "medio" },
    { word: "Garrafa", hint: "Contém líquidos", category: "Objetos 📦", difficulty: "facil" }
  ],
  "Marvel 🦸": [
    { word: "Homem de Ferro", hint: "Gênio, bilionário, playboy", category: "Marvel 🦸", difficulty: "medio" },
    { word: "Thor", hint: "Deus do trovão", category: "Marvel 🦸", difficulty: "facil" },
    { word: "Viúva Negra", hint: "Espiã russa", category: "Marvel 🦸", difficulty: "dificil" }
  ],
  "Comida 🍕": [
    { word: "Pizza", hint: "Redonda, dividida em triângulos", category: "Comida 🍕", difficulty: "facil" },
    { word: "Hambúrguer", hint: "Pão, carne e queijo", category: "Comida 🍕", difficulty: "facil" },
    { word: "Sushi", hint: "Arroz e peixe cru", category: "Comida 🍕", difficulty: "medio" }
  ],
  "Filmes 🎬": [
    { word: "Matrix", hint: "A pílula vermelha ou azul", category: "Filmes 🎬", difficulty: "medio" },
    { word: "Avatar", hint: "Seres azuis em Pandora", category: "Filmes 🎬", difficulty: "facil" },
    { word: "Titanic", hint: "O navio que afunda", category: "Filmes 🎬", difficulty: "facil" },
    { word: "Star Wars", hint: "Guerra nas estrelas", category: "Filmes 🎬", difficulty: "medio" }
  ],
  "Tecnologia 💻": [
    { word: "iPhone", hint: "Celular da Apple", category: "Tecnologia 💻", difficulty: "facil" },
    { word: "ChatGPT", hint: "IA que conversa", category: "Tecnologia 💻", difficulty: "facil" },
    { word: "Bitcoin", hint: "Moeda digital", category: "Tecnologia 💻", difficulty: "medio" },
    { word: "Windows", hint: "Sistema da Microsoft", category: "Tecnologia 💻", difficulty: "facil" }
  ],
  "Cidades 🏙️": [
    { word: "São Paulo", hint: "Terra da garoa", category: "Cidades 🏙️", difficulty: "facil" },
    { word: "Nova York", hint: "A cidade que nunca dorme", category: "Cidades 🏙️", difficulty: "facil" },
    { word: "Rio de Janeiro", hint: "Cidade maravilhosa", category: "Cidades 🏙️", difficulty: "facil" },
    { word: "Londres", hint: "Terra do Big Ben", category: "Cidades 🏙️", difficulty: "medio" }
  ],
  "Lugares 🌍": [
    { word: "Paris", hint: "Cidade Luz", category: "Lugares 🌍", difficulty: "facil" },
    { word: "Tóquio", hint: "Capital do Japão", category: "Lugares 🌍", difficulty: "medio" },
    { word: "Brasil", hint: "País do futebol", category: "Lugares 🌍", difficulty: "facil" }
  ],
  "Profissões 💼": [
    { word: "Bombeiro", hint: "Apaga incêndios", category: "Profissões 💼", difficulty: "facil" },
    { word: "Astronauta", hint: "Vai para o espaço", category: "Profissões 💼", difficulty: "medio" },
    { word: "Programador", hint: "Escreve código", category: "Profissões 💼", difficulty: "medio" }
  ],
  "Animais 🦊": [
    { word: "Leão", hint: "Rei da selva", category: "Animais 🦊", difficulty: "facil" },
    { word: "Tubarão", hint: "Predador do mar", category: "Animais 🦊", difficulty: "medio" },
    { word: "Gato", hint: "Diz miau", category: "Animais 🦊", difficulty: "facil" }
  ]
};

export const CREDITS = {
  author: "jaoxx99",
  instagram: "https://www.instagram.com/jaoxx99"
};

export const TITLES = [
  "Novato",
  "Astuto",
  "Predador",
  "Elite",
  "Mestre",
  "Lenda da Alcatéia",
  "Raposa Lendária",
  "Impostor Fantasma",
  "Detector de Mentiras",
  "Mestre da Enganação"
];

export const ACHIEVEMENTS = [
  { id: '10_imp_hits', name: 'Alcatéia Vigilante', description: 'Acertar 10 impostores na votação', icon: '🎯' },
  { id: '5_imp_wins', name: 'Impostor Fantasma', description: 'Ganhar 5 partidas como impostor', icon: '👻' },
  { id: '20_games', name: 'Maratona Fox', description: 'Jogar 20 partidas no total', icon: '🏃' },
  { id: 'zero_votes', name: 'Intocável', description: 'Vencer uma partida sem receber nenhum voto', icon: '🛡️' },
  { id: 'guess_word', name: 'Mestre da Enganação', description: 'Acertar a palavra na virada como impostor', icon: '🧠' }
];

export const UPDATE_LOGS = [
  { version: "2.0", date: "Maio 2024", changes: ["Sistema de conquistas 🏆", "Títulos equipáveis", "Sons e vibração 🔊", "Timer dinâmico", "Editor de categorias Pro", "Modos de jogo (Hardcore, Caos...)"] },
  { version: "1.6", date: "Abril 2024", changes: ["Ranking Global", "XP e Níveis", "Match History", "Importação de JSON"] },
  { version: "1.0", date: "Março 2024", changes: ["Lançamento Oficial", "Mecânica de Impostor", "Temas Iniciais"] }
];
