import {
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Divider,
	IconButton,
	Slide,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { type TransitionProps } from "@mui/material/transitions";
import { forwardRef } from "react";
import { ModalProps } from "../types/ui/Modal";
import Box from "./Box";
import Typography from "./Typography";

const SlideTransition = forwardRef(function Transition(
	props: TransitionProps & { children: React.ReactElement },
	ref: React.Ref<unknown>,
) {
	return <Slide direction='up' ref={ref} {...props} />;
});

const Modal = ({
	open,
	onClose,
	title,
	subtitle,
	icon,
	actions,
	children,
	size = "sm",
	hideCloseButton = false,
	disableClose = false,
	noPadding = false,
	accentColor,
	sx,
	TransitionComponent,
	// ...rest
}: ModalProps) => {
	const handleClose = (_: unknown, reason?: string) => {
		if (
			disableClose &&
			(reason === "backdropClick" || reason === "escapeKeyDown")
		)
			return;
		onClose();
	};

	return (
		<Dialog
			open={open}
			onClose={handleClose}
			maxWidth={size}
			fullWidth
			TransitionComponent={SlideTransition}
			transitionDuration={{ enter: 280, exit: 200 }}
			PaperProps={{
				elevation: 0,
				sx: {
					borderRadius: "14px",
					overflow: "hidden",
					border: "1px solid",
					borderColor: "divider",
					// Accent strip at the top
					"&::before": {
						content: '""',
						display: "block",
						position: "absolute",
						top: 0,
						left: 0,
						right: 0,
						height: "3px",
						background:
							accentColor ?? "linear-gradient(90deg, #1976d2, #42a5f5)",
						zIndex: 1,
					},
				},
			}}
			BackdropProps={{
				sx: {
					backdropFilter: "blur(4px)",
					backgroundColor: "rgba(0,0,0,0.45)",
				},
			}}
            sx={{
                "& .MuiDialog-paper": {
                    borderRadius: "10px",
                },
                ...sx
            }}	
		>
			{/* ── Header ── */}
			{(title || !hideCloseButton) && (
				<>
					<DialogTitle
						component='div'
						sx={{
							px: 3,
							pt: 3,
							pb: subtitle ? 0.5 : 2,
							display: "flex",
							alignItems: "flex-start",
							justifyContent: "space-between",
							overflow: "hidden",
							gap: 1,
						}}
					>
						<Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
							{icon && (
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										width: 38,
										height: 38,
										borderRadius: "10px",
										bgcolor: "primary.50",
										color: "primary.main",
										flexShrink: 0,
										"& svg": { fontSize: 20 },
									}}
								>
									{icon}
								</Box>
							)}
							<Box>
								{title &&
									(typeof title === "string" ? (
										<Typography variant='h6' fontWeight={600} sx={{lineHeight:1.3}}>
											{title}
										</Typography>
									) : (
										title
									))}
								{subtitle && (
									<Typography
										variant='caption'
										color='text.secondary'
										sx={{
											display: "block",
											mt: 0.3,
										}}
									>
										{subtitle}
									</Typography>
								)}
							</Box>
						</Box>

						{!hideCloseButton && (
							<IconButton
								onClick={onClose}
								size='small'
								aria-label='Close modal'
								sx={{
									color: "text.secondary",
									mt: "-2px",
									"&:hover": { bgcolor: "action.hover", color: "text.primary" },
								}}
							>
								<CloseIcon fontSize='small' />
							</IconButton>
						)}
					</DialogTitle>

					<Divider sx={{ mx: 3, mt: subtitle ? 1.5 : 0 }} />
				</>
			)}

			{/* ── Content ── */}
			<DialogContent
				sx={{
					px: noPadding ? 0 : 3,
					py: noPadding ? 0 : 2.5,
					"&::-webkit-scrollbar": { width: "6px" },
					"&::-webkit-scrollbar-track": { bgcolor: "transparent" },
					"&::-webkit-scrollbar-thumb": {
						bgcolor: "divider",
						borderRadius: "6px",
					},
					overflowX: "clip"
				}}
			>
				{children}
			</DialogContent>

			{/* ── Footer ── */}
			{actions && (
				<>
					<Divider sx={{ mx: 3 }} />
					<DialogActions sx={{ px: 3, py: 2, gap: 1 }}>{actions}</DialogActions>
				</>
			)}
		</Dialog>
	);
};

export default Modal;
