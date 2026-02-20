// services/api.js

export const getCharacters = async (page = 1) => {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character?page=${page}`
  );

  if (!response.ok) {
    throw new Error("Error fetching characters");
  }

  const data = await response.json();
  return data;
};