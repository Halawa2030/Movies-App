// import * as React from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import IconButton from "@mui/material/IconButton";
// import Typography from "@mui/material/Typography";
// import Container from "@mui/material/Container";
// import Avatar from "@mui/material/Avatar";
// import Button from "@mui/material/Button";
// import avater from '../assets/avatar.jpg'

// function ResponsiveAppBar() {
//   return (
//     <AppBar position="static">
//       <Container maxWidth="xl">
//         <Toolbar
//           disableGutters
//           sx={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <Box sx={{ display: "flex", alignItems: "center" }}>
//             <IconButton sx={{ p: 0 }}>
//               <Avatar alt="User" src={avater} />
//             </IconButton>
//           </Box>

//           <Typography
//             variant="h6"
//             noWrap
//             component="div"
//             sx={{
//               flexGrow: 1,
//               textAlign: "center",
//               fontFamily: "monospace",
//               fontWeight: 700,
//               letterSpacing: ".2rem",
//               color: "inherit",
//               textDecoration: "none",
//             }}
//           >
//             Movies App
//           </Typography>

//           <Button color="inherit" sx={{ fontWeight: "bold" }}>
//           <span>❤️</span>  WatchList
//           </Button>
//         </Toolbar>
//       </Container>
//     </AppBar>
//   );
// }

// export default ResponsiveAppBar;
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom"; // 👈 استدعاء Link
import avater from "../assets/avatar.jpg";

function ResponsiveAppBar() {
  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Avatar مربوط بصفحة البروفايل */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton sx={{ p: 0 }}>
              <Link to="/profile">
                <Avatar alt="User" src={avater} />
              </Link>
            </IconButton>
          </Box>

          {/* اسم التطبيق (link للـ Home) */}
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{
              flexGrow: 1,
              textAlign: "center",
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".2rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              Movies App
            </Link>
          </Typography>

          {/* زر WatchList */}
          <Button color="inherit" sx={{ fontWeight: "bold" }}>
            <Link
              to="/watchlist"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <span>❤️</span> WatchList
            </Link>
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveAppBar;
