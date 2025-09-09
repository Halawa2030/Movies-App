
import { useEffect, useState } from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CircularProgress,
  Box
} from "@mui/material";

export default function NowPlaying() {
  // بتاعت الافلام
  const [movies, setMovies] = useState([]);
  // Watch List دي بتاعت حاله الايقونه ال ساعتها هنضيفها ف ال 
  const [likedMovies, setLikedMovies] = useState({});
//بتاعت الفيتش
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/now_playing?api_key=ee0a88017849118fe3e37b72e1866e0e&language=en-US&page=1"
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.results);
        setMovies(data.results.slice(10, 20));
        setLoading(false);
      })

      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

    if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <CircularProgress size={70} thickness={5} />
      </Box>
    );
  }


  const toggleLike = (id) => {
    setLikedMovies((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <Typography
        variant="h4"
        gutterBottom
        style={{ textAlign: "start", margin: "0px 10px 5px" }}
      >
        Now Playing
      </Typography>
      <Grid container spacing={3}>
        {movies.map((movie) => {
          const percentage = Math.round(movie.vote_average * 10);

          return (
            <Grid item key={movie.id} xs={12} sm={6} md={3}>
              <Card
                style={{ position: "relative" }}
                id="Cards"
                sx={{ maxWidth: 220, borderRadius: "16px", boxShadow: 3 }}
              >
                <CardMedia
                  style={{ margin: "2px" }}
                  component="img"
                  height="250"
                  image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />

                {/* الدائرة النص فوق الصورة ونص تحت */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 70,
                    left: 10,
                  }}
                >
                  <Box position="relative" display="inline-flex">
                    <CircularProgress
                      variant="determinate"
                      value={percentage}
                      size={45}
                      style={{ backgroundColor: "#ddd", borderRadius: "50%" }}
                      thickness={5}
                      color={
                        percentage > 70
                          ? "success"
                          : percentage > 40
                          ? "warning"
                          : "error"
                      }
                    />
                    <Box
                      sx={{
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        position: "absolute",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography
                        variant="caption"
                        component="div"
                        color="text.secondary"
                      >
                        {`${percentage}%`}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <CardContent>
                  <Typography
                    style={{
                      textAlign: "start",
                      margin: "0px",
                      padding: "2px",
                    }}
                    gutterBottom
                    variant="p"
                    component="div"
                    sx={{ fontWeight: "bold" }}
                  >
                    {movie.title}
                  </Typography>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      style={{ textAlign: "start" }}
                      variant="body2"
                      color="text.secondary"
                    >
                      {movie.release_date}
                    </Typography>

                    
                    {likedMovies[movie.id] ? (
                      <FavoriteIcon
                        style={{ color: "red", cursor: "pointer" }}
                        onClick={() => toggleLike(movie.id)}
                      />
                    ) : (
                      <FavoriteBorderIcon
                        style={{ color: "red", cursor: "pointer" }}
                        onClick={() => toggleLike(movie.id)}
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
}




// // components/NowPlaying.jsx
// import React, { useEffect, useState } from "react";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import FavoriteIcon from "@mui/icons-material/Favorite";
// import {
//   Grid,
//   Card,
//   CardMedia,
//   CardContent,
//   Typography,
//   CircularProgress,
//   Box,
// } from "@mui/material";
// import { useSearchParams } from "react-router-dom";

// export default function NowPlaying() {
//   const [movies, setMovies] = useState([]);
//   const [likedMovies, setLikedMovies] = useState({});
//   const [loading, setLoading] = useState(true);

//   // اقرأ query param "page" من الرابط (مثلاً /now-playing?page=2)
//   const [searchParams] = useSearchParams();
//   const pageParam = parseInt(searchParams.get("page") || "1", 10);

//   useEffect(() => {
//     setLoading(true);
//     fetch(
//       `https://api.themoviedb.org/3/movie/now_playing?api_key=ee0a88017849118fe3e37b72e1866e0e&language=en-US&page=${pageParam}`
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         setMovies(data.results ? data.results.slice(0, 10) : []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, [pageParam]);

//   if (loading) {
//     return (
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           height: "60vh",
//         }}
//       >
//         <CircularProgress size={60} thickness={5} />
//       </Box>
//     );
//   }

//   const toggleLike = (id) => {
//     setLikedMovies((prev) => ({
//       ...prev,
//       [id]: !prev[id],
//     }));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <Typography
//         variant="h4"
//         gutterBottom
//         style={{ textAlign: "start", margin: "0px 10px 5px" }}
//       >
//         Now Playing (page {pageParam})
//       </Typography>
//       <Grid container spacing={3}>
//         {movies.map((movie) => {
//           const percentage = Math.round((movie.vote_average || 0) * 10);

//           return (
//             <Grid item key={movie.id} xs={12} sm={6} md={3}>
//               <Card
//                 style={{ position: "relative" }}
//                 id="Cards"
//                 sx={{ maxWidth: 220, borderRadius: "16px", boxShadow: 3 }}
//               >
//                 <CardMedia
//                   style={{ margin: "2px" }}
//                   component="img"
//                   height="250"
//                   image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                   alt={movie.title}
//                 />

//                 {/* نسبة التقييم فوق الصورة */}
//                 <Box
//                   sx={{
//                     position: "absolute",
//                     bottom: 70,
//                     left: 10,
//                   }}
//                 >
//                   <Box position="relative" display="inline-flex">
//                     <CircularProgress
//                       variant="determinate"
//                       value={percentage}
//                       size={45}
//                       style={{ backgroundColor: "#ddd", borderRadius: "50%" }}
//                       thickness={5}
//                       color={
//                         percentage > 70 ? "success" : percentage > 40 ? "warning" : "error"
//                       }
//                     />
//                     <Box
//                       sx={{
//                         top: 0,
//                         left: 0,
//                         bottom: 0,
//                         right: 0,
//                         position: "absolute",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                       }}
//                     >
//                       <Typography variant="caption" component="div" color="text.secondary">
//                         {`${percentage}%`}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Box>

//                 <CardContent>
//                   <Typography
//                     style={{ textAlign: "start", margin: "0px", padding: "2px" }}
//                     gutterBottom
//                     variant="body1"
//                     component="div"
//                     sx={{ fontWeight: "bold" }}
//                   >
//                     {movie.title}
//                   </Typography>

//                   <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                     <Typography style={{ textAlign: "start" }} variant="body2" color="text.secondary">
//                       {movie.release_date}
//                     </Typography>

//                     {likedMovies[movie.id] ? (
//                       <FavoriteIcon style={{ color: "red", cursor: "pointer" }} onClick={() => toggleLike(movie.id)} />
//                     ) : (
//                       <FavoriteBorderIcon style={{ color: "red", cursor: "pointer" }} onClick={() => toggleLike(movie.id)} />
//                     )}
//                   </div>
//                 </CardContent>
//               </Card>
//             </Grid>
//           );
//         })}
//       </Grid>
//     </div>
//   );
// }
