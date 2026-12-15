import { UNITS, type Units } from '../types/Units';
import { isUnit } from '../utils/isUnit';

interface SearchBarSelectProps {
  unitValue: Units;
  onUnitsChange: (unit: Units) => void;
}

export const SearchBarSelect = ({ unitValue, onUnitsChange }: SearchBarSelectProps) => {
  return (
    <select
      className="units-select"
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
  );
};
