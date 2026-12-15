import type { Dispatch } from 'react';
import type { SavedLocation } from '../types/SavedLocation';
import { SavedLocationItem } from './SavedLocationItem';
import type { SavedLocationsAction } from '../reducers/savedLocationsReducer';

interface SavedLocationListProps {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
}

export const SavedLocationList = ({ locations, dispatch }: SavedLocationListProps) => {
  return (
    <section className="saved-locations">
      <h2>Saved Locations </h2>
      <ul className="saved-locations-container">
        {locations.map((location) => (
          <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
        ))}
      </ul>
    </section>
  );
};
