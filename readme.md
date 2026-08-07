# Overview

This project is a Movie Database Application built with Node.js and PostgreSQL. The application connects to a PostgreSQL relational database, sends SQL commands, retrieves database results, and displays movie information.

The purpose of this software is to practice relational database concepts, SQL queries, CRUD operations (Create, Read, Update, Delete), database relationships, and how an application communicates with a database.

Software Demo Video: [https://youtu.be/FwZ3ttV0gwU](https://youtu.be/FwZ3ttV0gwU)

# Relational Database

The relational database used for this project is PostgreSQL.

The database stores movie information, user information, and watchlist relationships. The tables are connected using primary keys and foreign keys to maintain data integrity.

## Database Structure

### Users Table

Stores user information.

Columns:

- user_id (Primary Key)
- name
- email

### Movies Table

Stores movie information.

Columns:

- movie_id (Primary Key)
- title
- genre
- release_year

### Watchlist Table

Creates a relationship between users and movies.

Columns:

- watchlist_id (Primary Key)
- user_id (Foreign Key)
- movie_id (Foreign Key)

The database demonstrates:

- Creating tables
- Inserting records
- Retrieving records using SELECT queries
- Updating records
- Deleting records
- Joining tables using SQL JOIN statements

# Application Functionality

The Node.js application (`app.js`) connects to PostgreSQL using the `pg` library.

The application performs database operations by building and executing SQL commands, receiving database results, and using those results in the program.

The application includes:

- Connecting to the PostgreSQL database
- Retrieving movies from the database
- Displaying database results
- Adding new movie records
- Searching movies by genre
- Updating movie information
- Deleting movie records
- Using JOIN queries to retrieve related information

The application demonstrates how a software application communicates with a relational database.

# Project Files

The repository contains the following files:

- `database.sql` – Creates the PostgreSQL database tables, relationships, inserts sample data, and demonstrates SQL operations.

- `app.js` – Node.js application that connects to PostgreSQL and executes SQL commands.

- `db.js` – Contains the PostgreSQL database connection configuration.

- `package.json` – Contains the Node.js project information and required dependencies.

- `package-lock.json` – Stores the installed dependency versions.

- `README.md` – Contains the project documentation.

# Development Environment

- IDE: Visual Studio Code
- Programming Language: JavaScript (Node.js)
- Database: PostgreSQL
- Database Management Tool: pgAdmin
- Library: pg (node-postgres)

# How to Run the Application

1. Install the project dependencies:

```bash
npm install
```

2. Make sure PostgreSQL is running and your database has been created.

3. Run the application:

```bash
node app.js
```

The application connects to PostgreSQL and displays the movie records stored in the database.

# Useful Websites

- PostgreSQL Documentation  
  https://www.postgresql.org/docs/

- node-postgres Documentation  
  https://node-postgres.com/

- Node.js Documentation  
  https://nodejs.org/docs/latest/api/

# Development Time

The project required more than 20 hours of work, including:

- Planning the database
- Creating database tables
- Writing SQL queries
- Testing CRUD operations
- Building the Node.js application
- Connecting Node.js to PostgreSQL
- Debugging database connection issues
- Testing the application
- Updating documentation

**Total Development Time: 20 hours**

# Future Work

Future improvements for this project include:

- Adding a graphical user interface.
- Allowing users to add and edit movies interactively.
- Adding authentication and login functionality.
- Improving movie search capabilities.
- Expanding the database with additional tables and relationships.