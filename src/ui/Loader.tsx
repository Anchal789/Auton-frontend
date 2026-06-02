import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";

const Loader = () => {
	return (
		<Backdrop
			open={true}
			sx={{
				color: "#fff",
				zIndex: (theme) => theme.zIndex.modal + 999,
				backgroundColor: "rgba(0,0,0,0.45)",
				backdropFilter: "blur(3px)",
			}}
		>
			<CircularProgress color='inherit' />
		</Backdrop>
	);
};

export default Loader;