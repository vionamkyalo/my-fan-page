import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home() {
  return (
    <main>
      <Hero
        title="🌺My Favorites"
        tagline="🌸Let us be grateful to people who make us happy;
        They are the charming gardeners 🌹who make our souls blossom💞"
        
      />
      <CardGrid items={items} />
    </main>
  );
}
