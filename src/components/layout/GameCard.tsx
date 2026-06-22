import { Game } from '../../types';
import { useCart } from '../../context/CartContext';

interface Props {
  game: Game;
}

export const GameCard = ({ game }: Props) => {
  const { addToCart } = useCart();

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
      <img src={game.imageUrl} alt={game.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      <h3>{game.title}</h3>
      <p>${game.price.toFixed(2)}</p>
      <button onClick={() => addToCart(game)} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
        Agregar al Carrito
      </button>
    </div>
  );
};