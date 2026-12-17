# MongoDB and Express Notes

A small learning project for practicing MongoDB with Mongoose, then using Express and EJS to build a simple chat app. The examples cover MongoDB connections, schemas and models, validation, CRUD operations, and HTML forms that create, edit, and delete documents.

## Requirements

- [Node.js](https://nodejs.org/) and npm
- MongoDB running locally on its default port (`27017`)

The examples connect to MongoDB at `mongodb://127.0.0.1:27017`. They use three local databases: `test`, `amazon`, and `whatsapp`.

## Run the chat app

From the project directory, install dependencies and start the Express app:

```bash
npm install
node index2.js
```

Open [http://localhost:8080/chats](http://localhost:8080/chats) to view chats.
The app uses the `whatsapp` database and renders its pages with EJS templates in `views/`.

To populate the chat database with sample records, run this in a second terminal:

```bash
node init.js
```

`init.js` inserts the sample chats each time it runs, so running it repeatedly adds duplicates.

## Files and examples

| File | What it demonstrates |
| --- | --- |
| `index.js` | Connects to the `test` database and contains commented examples of Mongoose create, read, update, and delete operations for users. |
| `books.js` | Defines a book schema with required fields, length and minimum constraints, a default value, and an enum; includes a validation example using `runValidators`. |
| `index2.js` | Express chat app: list, create, edit, and delete routes, with Mongoose and method override for HTML forms. |
| `models/chat.js` | Mongoose schema and model for chat documents. |
| `init.js` | Inserts sample chat documents into `whatsapp`. |
| `views/` | EJS pages for listing, creating, and editing chats. |
| `public/style.css` | Styles for the chat list. |

## Useful routes

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/chats` | List all chats |
| `GET` | `/chats/new` | Show the new-chat form |
| `POST` | `/chats` | Create a chat |
| `GET` | `/chats/:id/edit` | Show the edit form |
| `PUT` | `/chats/:id` | Update a chat message |
| `DELETE` | `/chats/:id` | Delete a chat |

The edit and delete forms send `POST` requests with a `?_method=PUT` or `?_method=DELETE` query parameter; `method-override` converts them to the corresponding route methods.

## Notes

- The app listens on port `8080`.
- `index.js` and `books.js` are standalone learning examples; the main Express app is `index2.js`.
- The sample files connect directly to local MongoDB and do not use environment variables or a hosted database configuration.
