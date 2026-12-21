import { useLoaderData } from 'react-router';
import type { Character } from '../../types/Character';

export const Details = () => {
  const character = useLoaderData<{ data: Character }>().data;

  return (
    <aside className="details">
      <div className="details__media">
        <img src={character.image} alt={character.name} />
        <span className="pill pill--status details__status">
          <span className="dot dot--alive"></span>
          {character.status}
        </span>
        <div className="details__heading">
          <h2 className="details__name">{character.name}</h2>
          <span className="details__sub">
            {character.id} · {character.type} · {character.gender}
          </span>
        </div>
      </div>

      <div className="details__body">
        <div className="stats">
          <div className="stat">
            <b className="stat__value accent">{character.episode.length}</b>
            <span className="stat__label">Episodes</span>
          </div>
          <div className="stat">
            <b className="stat__value">{character.species}</b>
            <span className="stat__label">Species </span>
          </div>
          <div className="stat">
            <b className="stat__value">{character.gender}</b>
            <span className="stat__label">Gender</span>
          </div>
        </div>
        <dl className="info">
          <div className="info__row">
            <dt>Origin</dt>
            <dd>{character.origin.name}</dd>
          </div>
          <div className="info__row">
            <dt>Last known location</dt>
            <dd>{character.location.name}</dd>
          </div>
        </dl>
      </div>
    </aside>
  );
};
