const pool = require("./db");

// Display all movies
async function getMovies() {
  const result = await pool.query("SELECT * FROM movies");

  console.log("\nAll Movies:");
  console.table(result.rows);
}


// Add a new movie
async function addMovie(title, genre, year) {
  const query = `
    INSERT INTO movies (title, genre, release_year)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;

  const result = await pool.query(query, [title, genre, year]);

  console.log("\nMovie Added:");
  console.table(result.rows);
}


// Search movies
async function searchMovies(genre) {
  const query = `
    SELECT *
    FROM movies
    WHERE genre = $1;
  `;

  const result = await pool.query(query, [genre]);

  console.log("\nSearch Results:");
  console.table(result.rows);
}


// Update movie
async function updateMovie(id, newTitle) {
  const query = `
    UPDATE movies
    SET title = $1
    WHERE movie_id = $2
    RETURNING *;
  `;

  const result = await pool.query(query, [newTitle, id]);

  console.log("\nUpdated Movie:");
  console.table(result.rows);
}


// Delete movie
async function deleteMovie(id) {
  const query = `
    DELETE FROM movies
    WHERE movie_id = $1
    RETURNING *;
  `;

  const result = await pool.query(query, [id]);

  console.log("\nDeleted Movie:");
  console.table(result.rows);
}


// Join example
async function getWatchlist() {
  const query = `
    SELECT users.name, movies.title
    FROM users
    JOIN watchlist
    ON users.user_id = watchlist.user_id
    JOIN movies
    ON movies.movie_id = watchlist.movie_id;
  `;

  const result = await pool.query(query);

  console.log("\nUser Watchlist:");
  console.table(result.rows);
}


// Main application
async function main() {
  try {
    console.log("Connecting to PostgreSQL...");

    await getMovies();

    // Examples of SQL commands from the application
    // Uncomment these when you want to test them.

    // await addMovie("Avatar", "Fantasy", 2009);

    // await searchMovies("Action");

    // await updateMovie(1, "Inception Updated");

    // await deleteMovie(3);

    // await getWatchlist();

    console.log("\nApplication completed successfully!");

  } catch (error) {
    console.error("Database error:");
    console.error(error.message);

  } finally {
    await pool.end();
  }
}

main();