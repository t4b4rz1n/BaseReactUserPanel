import { alpha, createTheme } from "@mui/material";
import { grey } from "@mui/material/colors";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    label: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    label?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    label: true;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    background: true;
  }
}

const theme = createTheme({
  direction:
    localStorage.getItem("lang") !== null
      ? localStorage.getItem("lang") === "fa"
        ? "rtl"
        : "ltr"
      : "rtl",

  typography: {
    fontFamily: [
      localStorage.getItem("lang") !== null
        ? localStorage.getItem("lang") === "fa"
          ? "Vazirmatn"
          : "Inter"
        : "Vazirmatn",
      "sans-serif",
    ].join(","),
    button: {
      textTransform: "none",
    },
    label: {
      fontSize: "10px",
    },
  },
  palette: {
    background: {
      default: "#09090b",
      paper: "#09090b",
    },
    text: {
      primary: "#fff",
      secondary: "#a1a1aa",
    },
    secondary: {
      main: "#6366F1",
      "100": "rgb(129,140,248)",
    },
    primary: {
      main: "#fafafa",
      "900": "#4b4b4c",
    },
    grey: {
      "100": "#1f1f21",
      "200": "#d4d4d4",
      "300": "#353438",
      "400": "rgb(39,39,42)",
      //   "300": "#09090b",
      "800": "#101012",
      "900": "#59585b",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState, theme }) => ({
          borderRadius: "0.35rem",
          ":disabled": {
            border: "1px solid",
            borderColor: theme.palette.grey[100],
            backgroundColor: "transparent",
          },
          ...(ownerState.variant === "background" &&
            ownerState.color === "warning" && {
              backgroundColor: alpha(theme.palette.warning.main, 0.2),
              borderColor: theme.palette.warning.dark,
              color: alpha(theme.palette.warning.light, 0.8),
              ":hover": {
                backgroundColor: alpha(theme.palette.warning.main, 0.3),
              },
            }),
          ...(ownerState.variant === "background" &&
            ownerState.color === "success" && {
              backgroundColor: alpha(theme.palette.success.main, 0.2),
              borderColor: theme.palette.success.dark,
              color: alpha(theme.palette.success.light, 0.8),
              ":hover": {
                backgroundColor: alpha(theme.palette.success.main, 0.3),
              },
            }),
          ...(ownerState.variant === "background" &&
            ownerState.color === "error" && {
              backgroundColor: alpha(theme.palette.error.main, 0.2),
              borderColor: theme.palette.error.dark,
              color: alpha(theme.palette.error.light, 0.8),
              ":hover": {
                backgroundColor: alpha(theme.palette.error.main, 0.3),
              },
            }),
          ...(ownerState.variant === "background" &&
            ownerState.color === "info" && {
              backgroundColor: alpha(theme.palette.info.main, 0.2),
              borderColor: theme.palette.info.dark,
              color: alpha(theme.palette.info.light, 0.8),
              ":hover": {
                backgroundColor: alpha(theme.palette.info.main, 0.3),
              },
            }),
          ...(ownerState.variant === "background" &&
            ownerState.color === "secondary" && {
              backgroundColor: alpha(theme.palette.secondary.main, 0.2),
              borderColor: theme.palette.secondary.dark,
              color: alpha(theme.palette.secondary.light, 0.8),
              ":hover": {
                backgroundColor: alpha(theme.palette.secondary.main, 0.3),
              },
            }),
        }),
      },
      variants: [
        {
          props: { variant: "background", color: "primary" },
          style: {
            backgroundColor: alpha(grey[200], 0.2),
            borderColor: grey[200],
            color: alpha(grey[200], 0.8),
            ":hover": {
              color: "#fff",
              backgroundColor: alpha(grey[200], 0.3),
            },
          },
        },
      ],
    },
    MuiContainer: {
      styleOverrides: {
        maxWidthXl: {
          maxWidth: "10rem",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          color: "#fff",
          border: "1px solid",
          borderColor: "rgb(39,39,42)",
          backgroundColor: "#101012",
          borderRadius: "0.5rem",
          outline: "none",
          transition: "all 0.1s ease-in-out",
          ":hover": {
            borderColor: "#353438",
            backgroundColor: alpha("rgb(39,39,42)", 0.5),
          },
          "& fieldset": {
            border: "none",
          },
          "& .MuiSvgIcon-root": {
            color: "#d4d4d4",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "none",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ ownerState, theme }) => {
          if (ownerState.variant === "outlined") {
            if (ownerState.color === "default") {
              return {
                backgroundColor: alpha(
                  theme.palette.grey[200],
                  theme.palette.action.activatedOpacity
                ),
                borderColor: "#59585b",
                color: "#d4d4d4",
              };
            }
            if (ownerState.color === "secondary") {
              return {
                backgroundColor: alpha(theme.palette.secondary.main, 0.2),
                borderColor: theme.palette.secondary.dark,
                color: alpha(theme.palette.secondary.light, 0.8),
              };
            }
            if (ownerState.color === "warning") {
              return {
                backgroundColor: alpha(theme.palette.warning.main, 0.2),
                borderColor: theme.palette.warning.dark,
                color: alpha(theme.palette.warning.light, 0.8),
              };
            }
            if (ownerState.color === "success") {
              return {
                backgroundColor: alpha(theme.palette.success.main, 0.2),
                borderColor: theme.palette.success.dark,
                color: alpha(theme.palette.success.light, 0.8),
              };
            }
            if (ownerState.color === "error") {
              return {
                backgroundColor: alpha(theme.palette.error.main, 0.2),
                borderColor: theme.palette.error.dark,
                color: alpha(theme.palette.error.light, 0.8),
              };
            }
          }
          if (ownerState.variant === "filled") {
            if (ownerState.color === "default") {
              return {
                backgroundColor: "#9f9f9f",
                color: "#1f1f21",
              };
            }
            if (ownerState.color === "success") {
              return {
                backgroundColor: alpha(theme.palette.success.main, 0.5),
                color: theme.palette.success.light,
              };
            }
          }
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          backgroundColor: "rgb(39,39,42)",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          border: "1px solid",
          borderColor: "#1f1f21",
          borderRadius: "0.5rem",
          padding: "0.2rem",
        },
        list: {
          padding: 0,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          gap: "0.5rem",
          borderRadius: "0.25rem",
          "&:hover": {
            backgroundColor: "#1f1f21",
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        arrow: {
          color: "grey.400",
        },
      },
      defaultProps: {
        slotProps: {
          tooltip: {
            sx: {
              bgcolor: (theme) => alpha(theme.palette.grey[800], 0.8),
              minWidth: "fit-content",
            },
          },
        },
      },
    },
  },
});

export default theme;
