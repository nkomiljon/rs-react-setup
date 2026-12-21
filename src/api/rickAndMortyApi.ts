import type { Character } from '../types/Character';
import type { CharacterResponse } from '../types/CharacterResponse';

const API = 'https://rickandmortyapi.com/api';
const CHARACTERS_METHOD = '/character';

type APIResult<T> = { data: T; ok: boolean } | { aborted: boolean; message: string; ok: boolean };

export const getCharacters = async (
  page: number = 1,
  search: string,
  signal: AbortSignal,
): Promise<APIResult<CharacterResponse>> => {
  const searchParams = new URLSearchParams();
  if (search.length > 0) searchParams.set('name', search);
  if (page) searchParams.set('page', `${page}`);

  try {
    const response = await fetch(`${API}${CHARACTERS_METHOD}/?${searchParams}`, {
      signal,
    });

    if (!response.ok) {
      return {
        aborted: false,
        message: `Requset failed: ${response.status} code.`,
        ok: false,
      };
    }

    const data: CharacterResponse = await response.json();
    return {
      data: data,
      ok: true,
    };
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === 'AbortError';
    const message = error instanceof Error ? error.message : 'Unknown error';

    return {
      aborted,
      message,
      ok: false,
    };
  }
};

export const getCharacterById = async (
  id: number,
  signal: AbortSignal,
): Promise<APIResult<Character | null>> => {
  try {
    const response = await fetch(`${API}${CHARACTERS_METHOD}/${id}`, {
      signal,
    });
    if (!response.ok) {
      return {
        aborted: false,
        message: `Requset failed: ${response.status} code.`,
        ok: false,
      };
    }
    const data: Character = await response.json();
    return {
      data: data,
      ok: true,
    };
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === 'AbortError';
    const message = error instanceof Error ? error.message : 'Unknown error';
    return {
      aborted,
      message,
      ok: false,
    };
  }
};
