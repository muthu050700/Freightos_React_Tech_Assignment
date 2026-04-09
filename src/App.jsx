import React, { useState, useEffect } from 'react';
import { useCharacters } from './hooks/useCharacters';
import Character from './components/Character';
import Pagination from './components/Pagination';
import { Search, Loader2 } from 'lucide-react';

function App() {
  const [page, setPage] = useState(1);
  const [nameFilter, setNameFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchDelayName, setSearchDelayName] = useState('');

  useEffect(() => {
    // debugger
    const handler = setTimeout(() => {
      // debugger
      setSearchDelayName(nameFilter);
      setPage(1)
    }, 500);
    return () => clearTimeout(handler);
  }, [nameFilter]);

  const handleStatusChange = (e) => {
    // console.log(e.target.value);
    setStatusFilter(e.target.value);
    setPage(1);
  };

  const { characters, info, loading, error } = useCharacters(page, searchDelayName, statusFilter);

  return (
    <div className="min-h-screen bg-gray-100 p-4 mx-5">
      <header className="bg-white p-4 shadow rounded mb-6">
        <h1 className="text-2xl font-bold text-center mb-4">
          Rick and Morty Universe
        </h1>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* search Input */}
          <input
            type="text"
            placeholder="Search by name..."
            className="flex-1 border p-2 rounded outline-none focus:ring-2 focus:ring-blue-400"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
          {/* filter select */}
          <select
            className="border p-2 rounded outline-none focus:ring-2 focus:ring-blue-400"
            value={statusFilter}
            onChange={handleStatusChange}
          >
            <option value="">All</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </header>

      <div>
        {/* Error */}
        {error && (
          <p className="text-red-500 mb-4 text-center">
            Error: {error}
          </p>
        )}

        {/* loading */}

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : characters.length === 0 ? (
          <p className="text-center text-gray-500">No characters found</p>
        ) : (
          <>
            {/* cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {characters.map((char) => (
                <Character key={char.id} character={char} />
              ))}
            </div>

            {/* pagination */}
            <div className="mt-6">
              <Pagination
                currentPage={page}
                totalPages={info?.pages || 0}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
