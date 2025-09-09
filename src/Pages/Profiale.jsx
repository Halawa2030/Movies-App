
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Grid,
  Box,
  IconButton,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Halawa from '../assets/avatar.jpg'
// بيانات الأعضاء
const teamMembers = [
  {
    name: "Ashraf Halawa",
    role: "Frontend Developer",
    avatar: Halawa,
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },
  {
    name: "Member 2",
    role: "Frontend Developer",
    avatar: "https://i.pravatar.cc/150?img=2",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },
  {
    name: "Member 3",
    role: "Frontend Developer",
    avatar: "https://i.pravatar.cc/150?img=3",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },
  {
    name: "Member 4",
    role: "Frontend Developer",
    avatar: "https://i.pravatar.cc/150?img=4",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },
  {
    name: "Member 5",
    role: "Frontend Developer",
    avatar: "https://i.pravatar.cc/150?img=5",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  },
];

export default function Profile() {
  return (
    <Box
      sx={{
        flexGrow: 1,
        p: 5,
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", // خلفية جRADIENT
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* العنوان */}
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          mb: 5,
          fontWeight: "bold",
          color: "white",
          letterSpacing: ".1rem",
        }}
      >
         Meet Our Team
      </Typography>

      {/* الكروت */}
      <Grid container spacing={4} justifyContent="center">
        {teamMembers.map((member, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card
              sx={{
                textAlign: "center",
                p: 3,
                borderRadius: "20px",
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-10px) scale(1.05)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
                },
              }}
            >
              <Avatar
                src={member.avatar}
                alt={member.name}
                sx={{
                  width: 120,
                  height: 120,
                  mx: "auto",
                  mb: 2,
                  border: "3px solid #fff",
                }}
              />
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "bold", color: "#fff" }}
                >
                  {member.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "#ddd", mb: 2 }}>
                  {member.role}
                </Typography>

                {/* Social Links */}
                <Box>
                  <IconButton
                    component="a"
                    href={member.github}
                    target="_blank"
                    sx={{ color: "#fff", mx: 1 }}
                  >
                    <GitHubIcon />
                  </IconButton>
                  <IconButton
                    component="a"
                    href={member.linkedin}
                    target="_blank"
                    sx={{ color: "#0A66C2", mx: 1 }}
                  >
                    <LinkedInIcon />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}


// import React from "react";
// import { Card, CardContent, CardMedia, Typography, Avatar, Box, Grid, IconButton } from "@mui/material";
// import { GitHub, LinkedIn, Facebook } from "@mui/icons-material";

// const team = [
//   {
//     name: "Ashraf Halawa",
//     role: "Frontend Developer",
//     img: "https://i.pravatar.cc/150?img=11",
//     github: "https://github.com/",
//     linkedin: "https://linkedin.com/",
//     facebook: "https://facebook.com/",
//   },
//   {
//     name: "Mohamed Ali",
//     role: "Backend Developer",
//     img: "https://i.pravatar.cc/150?img=22",
//     github: "https://github.com/",
//     linkedin: "https://linkedin.com/",
//     facebook: "https://facebook.com/",
//   },
//   {
//     name: "Sara Ahmed",
//     role: "UI/UX Designer",
//     img: "https://i.pravatar.cc/150?img=33",
//     github: "https://github.com/",
//     linkedin: "https://linkedin.com/",
//     facebook: "https://facebook.com/",
//   },
//   {
//     name: "Omar Hassan",
//     role: "Full Stack Developer",
//     img: "https://i.pravatar.cc/150?img=44",
//     github: "https://github.com/",
//     linkedin: "https://linkedin.com/",
//     facebook: "https://facebook.com/",
//   },
//   {
//     name: "Laila Youssef",
//     role: "Project Manager",
//     img: "https://i.pravatar.cc/150?img=55",
//     github: "https://github.com/",
//     linkedin: "https://linkedin.com/",
//     facebook: "https://facebook.com/",
//   },
// ];

// export default function Profile() {
//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         py: 6,
//         px: 4,
//         background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
//       }}
//     >
//       <Typography
//         variant="h3"
//         align="center"
//         gutterBottom
//         sx={{ color: "white", fontWeight: "bold", mb: 6 }}
//       >
//         Meet Our Team 🚀
//       </Typography>

//       <Grid container spacing={4} justifyContent="center">
//         {team.map((member, index) => (
//           <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
//             <Card
//               sx={{
//                 bgcolor: "#1c1c1c",
//                 color: "white",
//                 borderRadius: "20px",
//                 boxShadow: "0px 6px 20px rgba(0,0,0,0.5)",
//                 transition: "transform 0.3s ease, box-shadow 0.3s ease",
//                 "&:hover": {
//                   transform: "translateY(-10px)",
//                   boxShadow: "0px 12px 25px rgba(0,0,0,0.7)",
//                 },
//               }}
//             >
//               <CardMedia sx={{ display: "flex", justifyContent: "center", pt: 3 }}>
//                 <Avatar
//                   alt={member.name}
//                   src={member.img}
//                   sx={{ width: 100, height: 100, border: "3px solid #00bcd4" }}
//                 />
//               </CardMedia>
//               <CardContent sx={{ textAlign: "center" }}>
//                 <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
//                   {member.name}
//                 </Typography>
//                 <Typography variant="body2" sx={{ color: "#aaa", mb: 2 }}>
//                   {member.role}
//                 </Typography>
//                 <Box>
//                   <IconButton component="a" href={member.github} target="_blank" sx={{ color: "white" }}>
//                     <GitHub />
//                   </IconButton>
//                   <IconButton component="a" href={member.linkedin} target="_blank" sx={{ color: "#0e76a8" }}>
//                     <LinkedIn />
//                   </IconButton>
//                   <IconButton component="a" href={member.facebook} target="_blank" sx={{ color: "#1877f2" }}>
//                     <Facebook />
//                   </IconButton>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// }
