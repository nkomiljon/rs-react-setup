import { NavLink, useLocation } from 'react-router';
import type { Character } from '../../types/Character';

interface CharacterProps {
  character: Character;
}

export const CharacterCard = ({ character }: CharacterProps) => {
  const location = useLocation();
  return (
    <NavLink
      className="card tint-1"
      aria-current="true"
      to={{ pathname: `${character.id}`, search: location.search }}
    >
      <span className="card__media">
        <img src={character.image} alt={character.name} loading="lazy" />
        <span className="card__check">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          Selected
        </span>
        <span className="pill pill--status">
          <span className="dot dot--alive"></span>
          {character.status}
        </span>
        <span className="pill pill--id">#{character.id}</span>
      </span>
      <span className="card__body">
        <span className="card__name">{character.name}</span>
        <span className="card__sub">
          {character.type} · {character.gender}
        </span>
        <span className="card__location">
          <span>{character.location.name}</span>
        </span>
        <span className="card__link">View details</span>
      </span>
    </NavLink>
  );
};
