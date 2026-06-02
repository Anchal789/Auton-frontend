import { Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => {
	return (
		<>
			{/* <div>Navbar</div> */}
			<Header />
			<Outlet />
		</>
	);
};

export default Layout;
