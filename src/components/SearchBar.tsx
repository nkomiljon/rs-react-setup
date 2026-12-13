import { type FormEvent } from 'react';
import { UNITS, type Unit } from '../types/Units';
import { isUnit } from '../utils/isUnit';

export interface SearchBarProps {
  value: string;
  unitValue: Unit;
  onCityChange: (city: string) => void;
  onUnitsChange: (unit: Unit) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export const SearchBar = ({
  value,
  unitValue,
  onCityChange,
  onUnitsChange,
  onSubmit,
}: SearchBarProps) => {
  return (
    <div className="search-bar">
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="city-input">City:</label>
          <input
            type="text"
            id="city-input"
            placeholder="Enter city name"
            value={value}
            onChange={(e) => onCityChange(e.target.value)}
          />
        </div>
        <button type="submit">Search</button>

        <select
          name="units"
          id="units-select"
          aria-label="Select units"
          onChange={(e) => {
            const selected = e.target.value;
            if (isUnit(selected)) {
              onUnitsChange(selected);
            }
          }}
          value={unitValue}
        >
          {UNITS.map((unit) => (
            <option key={unit} value={unit}>
              {unit.charAt(0).toUpperCase() + unit.slice(1)}
            </option>
          ))}
        </select>
      </form>
    </div>
  );
};
