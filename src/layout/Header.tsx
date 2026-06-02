import Button from "../components/Button";
import useLogout from "../pages/Auth/Logout";
import { useAuth } from "../store/useStore";

const Header = () => {
	const { isLoggedIn } = useAuth();

    const handleLogout = useLogout();

	return (
		<header className='bg-gray-900'>
			<nav
				aria-label='Global'
				className='mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8'
			>
				<div className='flex lg:flex-1'>
					<a   className='-m-1.5 p-1.5'>
						<img
							src='https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500'
							alt=''
							className='h-8 w-auto'
						/>
					</a>
				</div>

				<div className='hidden lg:flex lg:gap-x-12'>
					<a   className='text-sm font-semibold text-white'>
						Features
					</a>
					<a   className='text-sm font-semibold text-white'>
						Marketplace
					</a>
					<a   className='text-sm font-semibold text-white'>
						Company
					</a>
				</div>

				<div className='lg:flex lg:flex-1 lg:justify-end'>
					{isLoggedIn ? (
						<Button
							onClick={handleLogout}
							className='text-sm font-semibold text-white'
						>
							Logout <span>&rarr;</span>
						</Button>
					) : null}
				</div>
			</nav>
		</header>
	);
};

export default Header;
