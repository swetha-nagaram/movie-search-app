import React, {useState} from "react";
function App(){
  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);
   const API_KEY = "90b1c1e6"
   const searchMovie = async()=>{
    const response = await fetch(
      `https://www.omdbapi.com/?s=${movie}&apikey=${API_KEY}`
    );
     const data = await response.json();
     console.log(data);

     if (data.Search) {
      setMovies(data.Search);
     } else {
      setMovies([]);
     }
     setMovies(data.Search || []);
   };
   return (
    <div style={{textAlign: "center",marginTop: "40px"}}>
      <h1>Movie Search App</h1>
       <input
       type="text"
       placeholder="Enter Movie Name"
       value={movie}
       onChange={(e) => setMovie(e.target.value)}
       />

       <button onClick={searchMovie}>Search</button>

       <div>
        {movies.length > 0 &&
        movies.map((item) => (
          <div key={item.imdbID}>
            <h3>{item.Title}</h3>
            <img src={item.Poster} alt={item.Title} width="150" />
            <p>{item.Year}</p>
                   </div>
                  ))}
    </div>
    </div>
   );
}
export default App;