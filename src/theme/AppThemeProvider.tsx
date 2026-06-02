import { useMemo } from "react";
import { ThemeProvider, CssBaseline, useMediaQuery } from "@mui/material";
import { getAppTheme } from "./theme"; // Adjust path to where theme.ts is located

interface AppThemeProviderProps {
    children: React.ReactNode;
}

export const AppThemeProvider = ({ children }: AppThemeProviderProps) => {
    // Automatically detects if the user's OS is set to dark mode
    const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");

    // Determine the mode string
    const mode = prefersDarkMode ? "dark" : "light";

    // Memoize the theme generation so it only recalculates when the system preference changes
    const theme = useMemo(() => getAppTheme(mode), [mode]);

    return (
        <ThemeProvider theme={theme}>
            {/* CssBaseline kicks off an elegant, consistent, and simple baseline to build upon. */}
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
};