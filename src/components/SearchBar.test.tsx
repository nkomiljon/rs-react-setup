import { render } from '@testing-library/react';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders the input and button', () => {
    render(
      <SearchBar
        value=""
        unitValue="imperial"
        onCityChange={() => {}}
        onUnitsChange={() => {}}
        onSubmit={() => {}}
      />,
    );
  });
});
