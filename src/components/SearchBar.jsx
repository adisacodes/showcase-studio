function SearchBar({searchTerm, onSearch}) {
return (
    <div className="search-bar">
        <input type="text" placeholder="Search projects..." value={searchTerm} onChange={(e) =>onSearch(e.target.value)}
        />
    </div>  
)
}

export default SearchBar;

