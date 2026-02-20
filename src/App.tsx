import { useEffect, useState } from "react";
import { getCharacters } from "./services/api";
import CharacterCard from "./components/CharacterCard";
import "./services/App.css";
import type { Character } from "./types/Character";
import SearchBar from "./components/SearchBar";


function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);


  

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCharacters(page);
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      } catch  {
        setError("Error loading characters");
      } finally {
        setLoading(false);
      }
      
    };

    fetchData();
  }, [page]);

  const filteredCharacters = characters.filter((character) =>
  character.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1 className="title">Rick & Morty Characters</h1>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

<div className="grid-container">
  {filteredCharacters.map((character) => (
    <CharacterCard key={character.id} character={character} />
  ))}
</div> 
     
     <div style={{ textAlign: "center", marginTop: "40px" }}>
      <button
        onClick={() => setPage((prev) => prev - 1)}
        disabled={page === 1}
      >
        Previous
      </button>

      <span style={{ margin: "0 20px" }}>
        Page {page} of {totalPages}
      </span>

      <button
        onClick={() => setPage((prev) => prev + 1)}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  

    
    <div className="grid-container">
      
      {characters.map((character) => (
         <CharacterCard key={character.id} character={character} />
        
      ))}
    </div>
    </div>
  );
}

export default App;