// generateMovies.js
import fs from "fs";

const categories = [
  { id: "recent", title: "Recently Uploaded" },
  { id: "top", title: "Top Movies" },
  { id: "rated", title: "Highly Rated" },
  { id: "action", title: "Action" },
  { id: "romance", title: "Romance" },
  { id: "scifi", title: "Sci-Fi" }
];

// Unique movie title pool (will be reused randomly)
const uniqueTitles = [
  "Shadow of Eternity", "Moonlight Warriors", "Crimson Horizon", "Iron Destiny",
  "Winds of Avalon", "Silent Tempest", "Frostbite Legacy", "Beyond the Stars",
  "The Last Ember", "Golden Mirage", "Phantom Protocol", "Neon Nights",
  "Hidden Empire", "The Forgotten Realm", "Dawn of Chaos", "Silver Guardian",
  "Midnight Echo", "Blaze of Fate", "Emerald Skies", "Shattered Memories",
  "Fury of Titans", "Crystal Voyage", "Broken Symphony", "Violet Skies",
  "Shadowborn", "Titanfall Rising", "Reckoning Path", "Ashen Blood",
  "Celestial Run", "The Final Oracle", "Dark Matter Drift", "Galaxy Breakers",
  "Stoneheart Legacy", "Kings of Nowhere", "Obsidian Crown", "Riftwalkers",
  "City of Phantoms", "Mirage Protocol", "Solar Reborn", "Sapphire Flame",
  "Dragon’s Whisper", "Nightfall Paradox", "Starseer Prophecy", "Frozen Empire",
  "Neon Exile", "Infinite Storm", "Ancient Code", "Circuit of Fate",
  "Bloodmoon Empire", "Rise of Solaris"
];

const directors = [
  "Christopher Nolan",
  "Steven Spielberg",
  "James Cameron",
  "Quentin Tarantino",
  "Martin Scorsese",
  "Ridley Scott",
  "Patty Jenkins",
  "Greta Gerwig"
];

const casts = [
  "Leonardo DiCaprio", "Scarlett Johansson", "Tom Hanks", "Emma Stone",
  "Chris Evans", "Anne Hathaway", "Dwayne Johnson", "Natalie Portman",
  "Keanu Reeves", "Robert Downey Jr."
];

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomRating = () => Number((Math.random() * 2 + 7).toFixed(1));
const randomImage = (i) => `https://picsum.photos/seed/movie${i}/500/700`;

const moviesPerCategory = 100;
let categoriesData = [];

categories.forEach((cat, ci) => {
  const movies = [];

  for (let i = 1; i <= moviesPerCategory; i++) {
    const id = ci * moviesPerCategory + i;

    // Pick a clean title — NO numbers added
    const title = random(uniqueTitles);

    movies.push({
      id,
      title, // clean movie title
      image: randomImage(id),
      description: `A ${cat.title.toLowerCase()} movie titled "${title}".`,
      genre: cat.title,
      rating: randomRating(),
      director: random(directors),
      casts: [random(casts), random(casts), random(casts)],
      reviews: [
        {
          user: "User" + Math.ceil(Math.random() * 100),
          comment: "Loved the story!"
        },
        {
          user: "Critic" + Math.ceil(Math.random() * 100),
          comment: "Fantastic cinematography."
        }
      ]
    });
  }

  categoriesData.push({ ...cat, movies });
});

const data = { categories: categoriesData };

fs.mkdirSync("./public/api", { recursive: true });
fs.writeFileSync("./public/api/movies.json", JSON.stringify(data, null, 2));

console.log(
  "✅ movies.json generated successfully with",
  moviesPerCategory * categories.length,
  "movies"
);
