import { FunctionComponent } from "react";
import { Tabs as MuiTabs, Tab as MuiTab, Box } from "@mui/material";
import { CustomTabsProps } from "../types/common";

const Tabs: FunctionComponent<CustomTabsProps> = ({ options, ...props }) => (
	<MuiTabs
		{...props}
		sx={{ mb: props.sx?.mb || 2 }}
		centered={props.centered || true}
	>
		{options.map((option) => (
			<MuiTab
				key={option.value}
				value={option.value}
				disabled={option.disabled}
				label={
					option.count !== undefined ? (
						<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
							{option.label}
							<Box
								component='span'
								sx={{
									px: 1,
									py: 0.25,
									borderRadius: 4,
									bgcolor: "action.selected",
									fontSize: "0.75rem",
									fontWeight: "bold",
								}}
							>
								{option.count}
							</Box>
						</Box>
					) : (
						option.label
					)
				}
			/>
		))}
	</MuiTabs>
);

export default Tabs;
