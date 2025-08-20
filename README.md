### How to Test
Open these URLs in your browser:

Search:
http://localhost:3001/api/search?title=batman

Details (example IMDb ID):
http://localhost:3001/api/movies/tt0372784
<br>
<br>
<br>
The Movie Finder API is a small RESTful Express server that proxies requests to the public OMDb service. It loads configuration from a ```.env``` file (e.g., ```OMDB_API_KEY```, ```PORT```) via ```dotenv``` to keep secrets out of source control. Routes live in ```routes/movieRoutes.js``` and point to controller functions in controllers/movieController.js. There are two GET endpoints under ```/api```: ```/search?title=...```calls ```searchMovies()```, which validates the ```title``` query, requests OMDb with the ```s``` parameter and API key using Axios, and returns a trimmed list (title, year, imdbID, type, poster). ```/movies/:id``` calls ```getMovieDetails()```, which forwards the IMDb ID with the ```i``` parameter and returns a structured detail object. The server is stateless and responds with JSON and standard status codes (400 for missing input, 404 when OMDb reports no results, 500 on unexpected errors). This separation of routing and logic makes it easy to test and safe to extend.