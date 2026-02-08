import { useState } from "react";
import Card from "./Card";
import "./CardList.css";

export default function CardList() {
  const config = [
    {
      id: 1,
      title: "Mountain Escape",
      description: "A peaceful retreat in the mountains.",
      imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    {
      id: 2,
      title: "City Lights",
      description: "Experience the beauty of a vibrant city.",
      imageUrl: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63"
    },
    {
      id: 3,
      title: "Ocean Breeze",
      description: "Relax by the calm blue ocean.",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
      id: 4,
      title: "Forest Walk",
      description: "Reconnect with nature in the forest.",
      imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    },
    {
      id: 5,
      title: "Desert Adventure",
      description: "Feel the thrill of the desert dunes.",
      imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    {
      id: 6,
      title: "Desert",
      description: "Feel the thrill.",
      imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    }
  ];

  const [cards] = useState(config);

  return (
    <div className="card-list">
      {cards.map(item => (
        <Card
          key={item.id}
          title={item.title}
          description={item.description}
          imageUrl={item.imageUrl}
        />
      ))}
    </div>
  );
}
