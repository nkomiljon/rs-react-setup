import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacterById } from '../api/rickAndMortyApi';

export const detailsLoader = ({ params, request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const id = Number(params['id']);
  if (!Number.isInteger(id) || id <= 0) {
    throw redirect('/' + url.search);
  }

  return getCharacterById(id, request.signal);
};
