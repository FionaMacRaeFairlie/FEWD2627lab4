const SearchBar=({ filterText, inStockOnly,  onFilterTextChange, onInStockOnlyChange })=> {
  return (
    <div style={{ margin: '5px', padding: '5px' }}>
    <form>
      <input 
        type="text" 
        value={filterText} 
        placeholder="Search..."
        onChange={(e) => onFilterTextChange(e.target.value)}
        />
      <label> &nbsp;
        <input 
          type="checkbox" 
          checked={inStockOnly} 
          onChange={(e) => onInStockOnlyChange(e.target.checked)}
          />
        Only show available items
      </label>
    </form>
    </div>  
  );
}
export default SearchBar;