# Courses REST API

A small Node.js API that uses Express and Mongoose to store courses in MongoDB.

## Run it

1. Install Node.js and MongoDB Community Server.
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env`.
4. Start MongoDB on your computer. The example URI uses the database name `CoursesDB`.
5. Run `npm start`. The API uses port 3000 unless `PORT` is changed.

## Fields and code

The collection is named `Courses`. MongoDB creates `_id` for each document. Each course also has `name`, `instructor-name`, and `description`. The `Course.js` schema spells the key as `'instructor-name'` in quotes, so the API keeps the exact field name from the assignment instead of changing it to camelCase.

In `server.js`, Express reads JSON request bodies. `GET /courses` lists courses. `GET /courses/:id` finds one by its MongoDB ID. `POST /courses` creates one from the JSON body. `PUT /courses/:id` replaces its fields and checks the schema rules. `DELETE /courses/:id` removes it. `GET /courses/search?name=math` finds names containing the text, without matching letter case. Search is listed before `/:id` so Express recognizes the search path correctly. The small ID check and error responses make bad IDs and missing courses easier to understand.

## Endpoints and examples

Use `http://localhost:3000` as the base URL. These examples assume the server and MongoDB are running.

- List all: `curl http://localhost:3000/courses`
- Get one: `curl http://localhost:3000/courses/COURSE_ID`
- Search by part of a name: `curl 'http://localhost:3000/courses/search?name=math'`
- Create: `curl -X POST http://localhost:3000/courses -H 'Content-Type: application/json' -d '{"name":"Math 101","instructor-name":"Dr. Ali","description":"Introduction to mathematics"}'`
- Update: `curl -X PUT http://localhost:3000/courses/COURSE_ID -H 'Content-Type: application/json' -d '{"name":"Math 101","instructor-name":"Dr. Ali","description":"Updated course description"}'`
- Delete: `curl -X DELETE http://localhost:3000/courses/COURSE_ID`

Replace `COURSE_ID` with an `_id` returned by the API. Search text is a substring, and matching ignores uppercase or lowercase letters.
