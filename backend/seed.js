const mongoose = require('mongoose');
const Book = require('./models/Book');

const genres = ['Romance', 'Thriller', 'Sci-fi', 'Cooking', 'Health', 'Lifestyle', 'Fiction'];
const API_URL = 'https://openlibrary.org/search.json?q=bestseller&subject=';

const seedDatabase = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/bookstore', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing books
    await Book.deleteMany();
    console.log('Cleared existing books');

    let booksToInsert = [];
    let count = 0;

    // Fetch books from Open Library across different genres
    for (const genre of genres) {
      if (count >= 20) break;
      console.log(`Fetching ${genre} books...`);
      const res = await fetch(`${API_URL}${genre.toLowerCase()}&limit=5`);
      const data = await res.json();

      for (const item of data.docs) {
        if (count >= 20) break;
        if (item.cover_i && item.author_name) {
          const price = Math.floor(Math.random() * (1500 - 300 + 1)) + 300; // Random INR price
          booksToInsert.push({
            title: item.title,
            author: item.author_name[0],
            price: price,
            description: `A highly acclaimed book in the ${genre} genre by ${item.author_name[0]}. Dive into an unforgettable journey with this bestseller.`,
            category: genre,
            imageUrl: `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg`, // High-res image
          });
          count++;
        }
      }
    }

    await Book.insertMany(booksToInsert);
    console.log(`Successfully seeded ${booksToInsert.length} books!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
