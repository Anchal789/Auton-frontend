import { createTheme, alpha, PaletteMode } from "@mui/material/styles";

// ─── Type Augmentations ────────────────────────────────────────────────────────
declare module "@mui/material/styles" {
	interface Palette {
		olive: Palette["primary"];
	}
	interface PaletteOptions {
		olive?: PaletteOptions["primary"];
	}
	interface PaletteColor {
		lighter?: string;
		darker?: string;
		100?: string;
		200?: string;
		300?: string;
		400?: string;
		500?: string;
		600?: string;
		700?: string;
		800?: string;
		900?: string;
	}
	interface SimplePaletteColorOptions {
		lighter?: string;
		darker?: string;
		100?: string;
		200?: string;
		300?: string;
		400?: string;
		500?: string;
		600?: string;
		700?: string;
		800?: string;
		900?: string;
	}
}

// ─── Theme Generator ───────────────────────────────────────────────────────────
export const getAppTheme = (mode: PaletteMode) => {
	const isDark = mode === "dark";

	return createTheme({
		palette: {
			mode,
			background: {
				default: isDark ? "#0F1114" : "#F8F8FA",
				paper: isDark ? "#1E1F23" : "#ffffff",
			},
			divider: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
			text: {
				primary: isDark ? "#F1F3F5" : "#030213",
				secondary: isDark ? "#9BA1AB" : "#717182",
				disabled: isDark ? "#717182" : "#9BA1AB",
			},
			primary: {
				100: "#E8E8F5",
				200: "#C4C4E6",
				300: "#9191CE",
				400: "#5E5EB6",
				500: "#2B2B9E",
				600: "#131370",
				700: "#0A0A48",
				800: "#05052A",
				900: "#030213",
				lighter: "#E8E8F5",
				light: "#5E5EB6",
				main: "#030213",
				dark: "#0A0A48",
				darker: "#030213",
				contrastText: "#ffffff",
			},
			secondary: {
				100: "#F0F5EE",
				200: "#D4E6CB",
				300: "#B8D7A8",
				400: "#9DC385",
				500: "#8FAF7A",
				600: "#7A9A66",
				700: "#628050",
				800: "#4B623C",
				900: "#344429",
				lighter: "#F0F5EE",
				light: "#B8D7A8",
				main: "#8FAF7A",
				dark: "#628050",
				darker: "#344429",
				contrastText: "#0F1114",
			},
			olive: {
				100: "#EEF4EB",
				200: "#CFDFC8",
				300: "#AECA9F",
				400: "#8FAF7A",
				500: "#7C9A6D",
				600: "#6A8560",
				700: "#556347",
				800: "#3D4833",
				900: "#252D1F",
				lighter: "#EEF4EB",
				light: "#AECA9F",
				main: "#7C9A6D",
				dark: "#556347",
				darker: "#252D1F",
				contrastText: "#ffffff",
			},
			error: {
				100: "#FDE8EC",
				200: "#FAC3CF",
				300: "#F592A4",
				400: "#EF5F76",
				500: "#d4183d",
				600: "#B01432",
				700: "#8C1027",
				800: "#680C1C",
				900: "#440811",
				lighter: "#FDE8EC",
				light: "#F592A4",
				main: "#d4183d",
				dark: "#8C1027",
				darker: "#440811",
				contrastText: "#ffffff",
			},
			success: {
				100: "#D1FAF0",
				200: "#A3F3DC",
				300: "#6EE7C2",
				400: "#34D3A5",
				500: "#10B981",
				600: "#059669",
				700: "#047857",
				800: "#065F46",
				900: "#064E3B",
				lighter: "#D1FAF0",
				light: "#6EE7C2",
				main: "#10B981",
				dark: "#047857",
				darker: "#064E3B",
				contrastText: "#ffffff",
			},
			warning: {
				100: "#FEF3C7",
				200: "#FDE68A",
				300: "#FCD34D",
				400: "#FBBF24",
				500: "#F59E0B",
				600: "#D97706",
				700: "#B45309",
				800: "#92400E",
				900: "#78350F",
				lighter: "#FEF3C7",
				light: "#FCD34D",
				main: "#F59E0B",
				dark: "#B45309",
				darker: "#78350F",
				contrastText: "#000000",
			},
			grey: {
				100: "#F8F8FA",
				200: "#ECECF0",
				300: "#D8D8DF",
				400: "#B8B8C4",
				500: "#9BA1AB",
				600: "#717182",
				700: "#4A4A5A",
				800: "#2A2D35",
				900: "#1E1F23",
				A100: "#F8F8FA",
				A200: "#ECECF0",
				A400: "#717182",
				A700: "#2A2D35",
			},
		},
		typography: {
			fontFamily: "Rubik, Arial, sans-serif",
		},
		components: {
			MuiOutlinedInput: {
				styleOverrides: {
					root: ({ theme }) => ({
						borderRadius: "10px",
						backgroundColor:
							theme.palette.mode === "dark"
								? alpha(theme.palette.grey[800], 0.45)
								: theme.palette.background.paper,
						"& .MuiOutlinedInput-notchedOutline": {
							borderColor: theme.palette.divider,
						},
						"&:hover .MuiOutlinedInput-notchedOutline": {
							borderColor: alpha(theme.palette.secondary.main, 0.45),
						},
						"&.Mui-focused .MuiOutlinedInput-notchedOutline": {
							borderColor: theme.palette.secondary.main,
							borderWidth: "2px",
						},
						"&.Mui-error .MuiOutlinedInput-notchedOutline": {
							borderColor: theme.palette.error.main,
							borderWidth: "2px",
						},
					}),
					input: ({ theme }) => ({
						color: theme.palette.text.primary,
						"&::placeholder": {
							color: theme.palette.text.secondary,
							opacity: 1,
						},
					}),
				},
			},
			MuiInputAdornment: {
				styleOverrides: {
					root: ({ theme }) => ({ color: theme.palette.text.secondary }),
				},
			},
		},
	});
};
