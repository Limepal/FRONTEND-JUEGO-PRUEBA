import { useEffect, useState } from 'react';
import { GameCard } from '../components/layout/GameCard';
import { Game } from '../types';
import { Navbar } from '../components/layout/Navbar';

export const CatalogPage = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    const fetchGames = async () => {
      try {
        //  response = await fetch('URL_API');
        const mockData: Game[] = [
          { id: '1', title: 'The Legend of Zelda', price: 59.99, imageUrl: 'https://via.placeholder.com/150' },
          { id: '2', title: 'Cyberpunk 2077', price: 49.99, imageUrl: 'https://via.placeholder.com/150' },
          { id: '3', title: 'Elden Ring', price: 59.99, imageUrl: 'https://via.placeholder.com/150' },
        ];
        setGames(mockData);
      } catch (error) {
        console.error("Error cargando juegos", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  return (
    <div>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Catálogo de Juegos</h2>
        {loading ? <p>Cargando juegos...</p> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {games.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};