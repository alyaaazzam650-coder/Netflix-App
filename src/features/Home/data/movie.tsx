

export interface Movie {
  id: string;
  title: string;
  genre: string;
  rating: number;
  year: number;
  image: string;
  description: string;
}

export type Genre = 'All' | 'Action' | 'Sci-Fi' | 'Drama' | 'Thriller';



export const MOVIES: Movie[] = [
  { id: '1', title: 'Inception', genre: 'Sci-Fi', rating: 8.8, year: 2010, image: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg', description: 'A thief who steals corporate secrets through dream-sharing technology.' },
{ id: '2', title: 'The Dark Knight', genre: 'Action', rating: 9.0, year: 2008, image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', description: 'Batman faces the Joker.' },
{ id: '3', title: 'Interstellar', genre: 'Sci-Fi', rating: 8.6, year: 2014, image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', description: 'A team of explorers travel through a wormhole in space.' },
{ id: '4', title: 'Parasite', genre: 'Thriller', rating: 8.5, year: 2019, image: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', description: 'Greed and class discrimination threaten two families.' },
{ id: '5', title: 'The Godfather', genre: 'Drama', rating: 9.2, year: 1972, image: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLebADFczQEH.jpg', description: 'The aging patriarch of an organized crime dynasty.' },
{ id: '6', title: 'Avengers: Endgame', genre: 'Action', rating: 8.4, year: 2019, image: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg', description: 'The Avengers assemble to reverse the actions of Thanos.' },
{ id: '7', title: 'Dune', genre: 'Sci-Fi', rating: 8.0, year: 2021, image: 'https://image.tmdb.org/t/p/w500/d5NXSklpcvzeAbhaHdK8uGOVQ5Y.jpg', description: 'A noble family embroiled in a war for the galaxy.' },
{ id: '8', title: 'Joker', genre: 'Drama', rating: 8.4, year: 2019, image: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', description: 'Arthur Fleck is disregarded by society.' },
{ id: '9', title: 'Oppenheimer', genre: 'Drama', rating: 8.9, year: 2023, image: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', description: 'The story of J. Robert Oppenheimer.' },
{ id: '10', title: 'Mad Max: Fury Road', genre: 'Action', rating: 8.1, year: 2015, image: 'https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg', description: 'A woman rebels against a tyrannical ruler.' },
];

export const GENRES: Genre[] = ['All', 'Action', 'Sci-Fi', 'Drama', 'Thriller'];