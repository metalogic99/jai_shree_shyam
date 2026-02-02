// "use client";
// import { createTheme } from "@mui/material/styles";

// export const theme = createTheme({
//   palette: {
//     primary: {
//       main: "rgb(var(--color-primary))",
//     },
//     secondary: {
//       main: "rgb(var(--color-secondary))",
//     },
//   },
// });

"use client";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "rgb(var(--color-primary))",
    },
    secondary: {
      main: "rgb(var(--color-secondary))",
    },
  },
  typography: {
    button: {
      textTransform: "none", // disables uppercase for all buttons
      fontFamily: "var(--font-roboto)", // sets your custom font
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderWidth: 4, // optional: default border width
          borderColor: "primary", // optional: default border color
        },
      },
    },
  },
});
