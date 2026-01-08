import { Search } from "lucide-react";
import React, { useState } from "react";

const SearchInput = () => {
  const [query, setQuery] = useState("");
   console.log(query)
// Search
const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleSearch = () => {
    console.log('Search query:', query);
  };

  return (
    <form className="flex justify-center items-center mt-10 mb-5 max-w-4xl mx-auto relative">
      <input
        type="text"
        placeholder="Search for the visa you want to see..."
        value={query}
        onChange={handleInputChange}
        className="px-10 py-2 max-w-4xl w-full border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
      />
      <button
        // onClick={handleSearch}
        className="ml-3 px-4 py-2 rounded-full hover:text-blue-700 text-lg absolute right-1 hover:bg-gray-300"
      >
        <Search />
      </button>
    </form>
  );
}

export default SearchInput;
