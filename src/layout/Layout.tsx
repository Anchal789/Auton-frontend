import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./sidebar/Sidebar";


const Layout = () => {
	return (
		<>
			<div className='flex h-screen bg-background dark overflow-hidden'>
				{/* <div>Navbar</div> */}
				<Sidebar />
				<div className='flex-1 flex flex-col overflow-hidden bg-linear-to-br from-background via-background to-[#0F1018]'>
					<div className='flex flex-col h-full overflow-hidden'>
						<Header />
						<Outlet />
					</div>
				</div>
			</div>
		</>
	);
};

export default Layout;
