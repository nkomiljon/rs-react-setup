import { Outlet, useLoaderData, useSearchParams } from 'react-router';
import type { CharacterResponse } from '../../types/CharacterResponse';
import { CharacterCard } from '../../components/character-card/CharacterCard';
import { Pagination } from '../../components/pagination/Pagination';
import { parsePage } from '../../utils/parsePage';
import { SearchForm } from '../../components/search/SearchForm';

export const Characters = () => {
  const charactersData = useLoaderData<{ data: CharacterResponse }>();
  const characters = charactersData.data.results;
  const info = charactersData.data.info;

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = searchParams.get('page');
  const initialValue = searchParams.get('name');

  const handlePageChange = (page: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', `${page}`);
    setSearchParams(next);
  };

  const handleSearchChange = (value: string) => {
    const next = new URLSearchParams(searchParams);

    if (value) {
      next.set('name', value);
    } else {
      next.delete('name');
    }
    next.set('page', '1');
    setSearchParams(next);
  };

  return (
    <>
      <SearchForm initialValue={initialValue ?? ''} onSearch={handleSearchChange} />
      <section className="layout">
        <div className="list">
          <div className="cards">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
          <Pagination
            currentPage={parsePage(currentPage)}
            totalPages={info.pages}
            onPageChange={handlePageChange}
          />
        </div>
        <Outlet />
      </section>
    </>
  );
};
