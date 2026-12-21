export const EmptyDetails = () => {
  return (
    <aside className="details details--empty" aria-label="Character details">
      <span className="details__empty-icon"></span>
      <h2 className="details__empty-title">No character selected</h2>
      <p className="details__empty-text">Pick a card from the list to see their details here.</p>
    </aside>
  );
};
