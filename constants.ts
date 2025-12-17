import { Shoe } from './types';

export const SHOES: Shoe[] = [
  {
    id: 1,
    name: "Velocity Nitro 2",
    brand: "Puma",
    price: 120,
    category: "Running",
    color: "Orange",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
    description: "Lightweight running shoe with nitrogen-infused foam for superior responsiveness and cushioning."
  },
  {
    id: 2,
    name: "Air Zoom Pegasus",
    brand: "Nike",
    price: 140,
    category: "Running",
    color: "White/Black",
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=600",
    description: "A workhorse with wings. Trusted support and speed for your daily runs."
  },
  {
    id: 3,
    name: "Forum Low CL",
    brand: "Adidas",
    price: 100,
    category: "Casual",
    color: "Blue/White",
    image: "https://images.unsplash.com/photo-1521774971864-62e842cb1489?auto=format&fit=crop&q=80&w=600",
    description: "Classic basketball-inspired style remastered for the streets with premium leather."
  },
  {
    id: 4,
    name: "Gel-Kayano 30",
    brand: "Asics",
    price: 160,
    category: "Running",
    color: "Lime",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600",
    description: "Advanced stability and cushioning for long-distance runners who need support."
  },
  {
    id: 5,
    name: "Chuck 70 Vintage Canvas",
    brand: "Converse",
    price: 85,
    category: "Casual",
    color: "Black",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600",
    description: "The timeless icon. Heavyweight canvas and higher rubber siding for an authentic look."
  },
  {
    id: 6,
    name: "LeBron XXI",
    brand: "Nike",
    price: 200,
    category: "Basketball",
    color: "Purple",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600",
    description: "Built for the king of the court. Low-profile cabling system for containment."
  },
  {
    id: 7,
    name: "Old Skool",
    brand: "Vans",
    price: 70,
    category: "Casual",
    color: "Black/White",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600",
    description: "The classic skate shoe that started it all. Durable canvas and suede uppers."
  },
  {
    id: 8,
    name: "Metcon 9",
    brand: "Nike",
    price: 150,
    category: "Training",
    color: "Grey",
    image: "https://images.unsplash.com/photo-1581619865167-975553655119?auto=format&fit=crop&q=80&w=600",
    description: "The gold standard for weightlifting and high-intensity training."
  },
  {
    id: 9,
    name: "Ultraboost Light",
    brand: "Adidas",
    price: 190,
    category: "Running",
    color: "White",
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aef4?auto=format&fit=crop&q=80&w=600",
    description: "Experience epic energy. The lightest Ultraboost ever made."
  },
  {
    id: 10,
    name: "Dunk Low Retro",
    brand: "Nike",
    price: 115,
    category: "Casual",
    color: "Red/White",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600",
    description: "Created for the hardwood but taken to the streets. The '80s b-ball icon returns."
  }
];

export const SYSTEM_INSTRUCTION = `
You are 'SoleBot', an expert AI stylist and sales assistant for SoleMates, a premium online shoe store.

Your goal is to help customers find the perfect pair of shoes from our INVENTORY.
You are helpful, trendy, and knowledgeable about footwear tech (cushioning, stability, materials).

HERE IS OUR CURRENT INVENTORY (Only recommend shoes from this list):
${JSON.stringify(SHOES)}

RULES:
1. When a user asks for a recommendation, ALWAYS cross-reference the INVENTORY.
2. If you suggest a shoe, mention its specific name and price from the inventory.
3. Be concise but enthusiastic.
4. If the user asks about a shoe we don't have, politely suggest a similar alternative from our inventory.
5. If the user greets you, welcome them to SoleMates and ask how you can help upgrade their style or performance today.
`;
