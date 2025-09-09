// import React, { useEffect, useState } from 'react'
// import Container from "@mui/material/Container";
// import NowPlaying from './NowPlaying';
// import NowPlaying2 from './NowPlaying2';
// import PopularMovies from './PopularMovies';
// import PopularMovies2 from './PopularMovies2';
// // < 1 2 3 4 5 > ال ف اخر الصفحه 
// import Pagination from '@mui/material/Pagination';
// import Stack from '@mui/material/Stack';
// const Home = () => {
//  const [movies, setMovies] = useState([]);

//   useEffect(() => {
//     fetch(
//       "https://api.themoviedb.org/3/movie/now_playing?api_key=ee0a88017849118fe3e37b72e1866e0e&language=en-US&page=1"
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         // console.log(data.results); // علشان تشوف الداتا
//         setMovies(data.results);   // خزنها في ال state
//       })
//       .catch((err) => console.error(err));      
//   }, []); 
//    return (
//     <div>
//       <Container >
        
//       <section style={{
//         margin:"10px 0px",
//         padding:"20px",
//         backgroundColor:"#ddd",
//         borderRadius:"15px"
//       }}>
//         <h2 style={{textAlign:"start",padding:"0px 10px"} } >Welcome To Our Movies App</h2>
//         <p style={{textAlign:"start",padding:" 0px 10px"}}>Millons of movies,TV Show and Pepol to discover.Explor Now</p>
//       <form style={{ display: "flex", width: "100%" }}>
//   <input
//     type="text"
//     placeholder="Search..."
//     style={{
//       width: "75%",
//       margin:"15px",
//       padding: "10px",
//       fontSize: "16px",
//       border: "1px solid #ccc",
//       borderRadius: "10px",
//       outline: "none",
//     }}
//   />
//   <button
//     type="submit"
//     style={{
//       width: "20%",
//       margin:"15px" ,
//       padding: "10px",
//       fontSize: "16px",
//       border: "none",
//       backgroundColor: "#1976d2",
//       color: "white",
//       fontWeight: "bold",
//       cursor: "pointer",
//       borderRadius: "10px",
//     }}
//   >
//     Search
//   </button>
// </form>
//       </section>
//       <section>
//       <NowPlaying />
//       <NowPlaying2 />
//       <PopularMovies />
//       <PopularMovies2 />

//       </section>
//     <section style={{margin:"10px auto",display:"flex", justifyContent:"center"}}>
//     <Pagination count={4} variant="outlined" color="primary" />
//     </section>
//     </Container>
//     </div>
//   )
// }

// export default Home






import React, { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import NowPlaying from "./NowPlaying";
import NowPlaying2 from "./NowPlaying2";
import PopularMovies from "./PopularMovies";
import PopularMovies2 from "./PopularMovies2";
import Pagination from "@mui/material/Pagination";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1); // الصفحة الحالية

  // function تغير الصفحة
  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <div>
      <Container>
        <section
          style={{
            margin: "10px 0px",
            padding: "20px",
            backgroundColor: "#ddd",
            borderRadius: "15px",
          }}
        >
          <h2 style={{ textAlign: "start", padding: "0px 10px" }}>
            Welcome To Our Movies App
          </h2>
          <p style={{ textAlign: "start", padding: " 0px 10px" }}>
            Millons of movies,TV Show and Pepol to discover. Explor Now
          </p>
          <form style={{ display: "flex", width: "100%" }}>
            <input
              type="text"
              placeholder="Search..."
              style={{
                width: "75%",
                margin: "15px",
                padding: "10px",
                fontSize: "16px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                width: "20%",
                margin: "15px",
                padding: "10px",
                fontSize: "16px",
                border: "none",
                backgroundColor: "#1976d2",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                borderRadius: "10px",
              }}
            >
              Search
            </button>
          </form>
        </section>

        {/* الصفحات */}
        <section>
          {page === 1 && <NowPlaying />}
          {page === 2 && <NowPlaying2 />}
          {page === 3 && <PopularMovies />}
          {page === 4 && <PopularMovies2 />}
        </section>

        {/* الباجينيشن */}
        <section
          style={{ margin: "20px auto", display: "flex", justifyContent: "center" }}
        >
          <Pagination
            count={4} // عدد الصفحات
            page={page} // الصفحة الحالية
            onChange={handlePageChange} // عند التغيير
            variant="outlined"
            color="primary"
          />
        </section>
      </Container>
    </div>
  );
};

export default Home;















// // components/Home.jsx
// import React, { useState } from "react";
// import Container from "@mui/material/Container";
// import NowPlaying from "./NowPlaying";
// import PopularMovies from "./PopularMovies";
// import Pagination from "@mui/material/Pagination";
// import Stack from "@mui/material/Stack";
// import { useNavigate } from "react-router-dom";

// const Home = () => {
//   const navigate = useNavigate();
//   const [pageIndex, setPageIndex] = useState(1); // للتحكم بظلال الـ pagination

//   // خريطة الأرقام → مسارات
//   const handleChange = (event, value) => {
//     setPageIndex(value);

//     // خريطة بسيطة: 1 & 2 => now-playing (page 1,2) ; 3 & 4 => popular (page 1,2)
//     if (value === 1) navigate("/now-playing");
//     else if (value === 2) navigate("/now-playing?page=2");
//     else if (value === 3) navigate("/popular");
//     else if (value === 4) navigate("/popular?page=2");
//   };

//   return (
//     <div>
//       <Container>
//         <section
//           style={{
//             margin: "10px 0px",
//             padding: "20px",
//             backgroundColor: "#ddd",
//             borderRadius: "15px",
//           }}
//         >
//           <h2 style={{ textAlign: "start", padding: "0px 10px" }}>
//             Welcome To Our Movies App
//           </h2>
//           <p style={{ textAlign: "start", padding: " 0px 10px" }}>
//             Millions of movies, TV Shows and People to discover. Explore Now
//           </p>
//           <form style={{ display: "flex", width: "100%" }}>
//             <input
//               type="text"
//               placeholder="Search..."
//               style={{
//                 width: "75%",
//                 margin: "15px",
//                 padding: "10px",
//                 fontSize: "16px",
//                 border: "1px solid #ccc",
//                 borderRadius: "10px",
//                 outline: "none",
//               }}
//             />
//             <button
//               type="submit"
//               style={{
//                 width: "20%",
//                 margin: "15px",
//                 padding: "10px",
//                 fontSize: "16px",
//                 border: "none",
//                 backgroundColor: "#1976d2",
//                 color: "white",
//                 fontWeight: "bold",
//                 cursor: "pointer",
//                 borderRadius: "10px",
//               }}
//             >
//               Search
//             </button>
//           </form>
//         </section>

//         {/* هنا اعرض لمحة من الـ Now Playing و Popular (زي اللي كنت عاملهم) */}
//         <section>
//           <NowPlaying />
//         </section>

//         {/* Pagination في آخر الصفحة */}
//         <Stack spacing={2} alignItems="center" sx={{ my: 4 }}>
//           <Pagination
//             count={4}
//             page={pageIndex}
//             onChange={handleChange}
//             color="primary"
//             showFirstButton
//             showLastButton
//           />
//         </Stack>
//       </Container>
//     </div>
//   );
// };

// export default Home;
