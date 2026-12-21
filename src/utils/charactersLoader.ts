import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../api/rickAndMortyApi';
import { parsePage } from './parsePage';

export const charactersLoader = ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const name = url.searchParams.get('name') ?? '';
  const pageNum = url.searchParams.get('page');
  const page = parsePage(pageNum);

  if (pageNum !== String(page)) {
    url.searchParams.set('page', String(page));
    throw redirect(url.pathname + url.search);
  }

  return getCharacters(page, name, request.signal);
};
