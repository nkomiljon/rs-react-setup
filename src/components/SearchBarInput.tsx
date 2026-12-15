interface SearchBarInputProps {
  query: string;
  onChangeQuery: (value: string) => void;
}
export const SearchBarInput = ({ query, onChangeQuery }: SearchBarInputProps) => {
  return (
    <>
      <label htmlFor="city-input">City:</label>
      <input
        type="text"
        id="city-input"
        placeholder="Enter city name"
        value={query}
        onChange={(e) => onChangeQuery(e.target.value)}
        autoComplete="off"
      />
    </>
  );
};
