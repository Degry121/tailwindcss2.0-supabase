import React from 'react'
import Logo from './img/logo.svg'
import ArrowIcon from './img/arrow.svg'

const Header = () => {
	return (
		<header className='bg-[#181818] border-b border-[#2e2e2e]'>
			<div className='max-w-[1920px] mx-auto flex items-center justify-between py-5 px-6 lg:px-16 xl:px-24'>
				{/* Логотип */}
				<div className='flex items-center space-x-10'>
					<img src={Logo} alt='Supabase' className='h-6 w-auto' />

					{/* Навигация */}
					<nav className='hidden md:flex items-center space-x-8'>
						<a
							href='#'
							className='flex items-center text-gray-300 hover:text-white transition'
						>
							Product
							<img src={ArrowIcon} alt='' className='ml-1 h-3 w-3' />
						</a>
						<a
							href='#'
							className='flex items-center text-gray-300 hover:text-white transition'
						>
							Developers
							<img src={ArrowIcon} alt='' className='ml-1 h-3 w-3' />
						</a>
						<a href='#' className='text-gray-300 hover:text-white transition'>
							Beta
						</a>
						<a href='#' className='text-gray-300 hover:text-white transition'>
							Pricing
						</a>
					</nav>
				</div>

				{/* Кнопки справа */}
				<div className='flex items-center space-x-5'>
					<button className='bg-[#24B47E] hover:bg-[#1ea371] text-white px-4 py-2 rounded-md text-sm font-medium transition'>
						Start your project
					</button>
					<a
						href='#'
						className='hidden md:block text-gray-300 hover:text-white transition'
					>
						Sign in
					</a>

					{/* Бургер для мобилок (без функционала) */}
					<div className='md:hidden text-gray-300 text-2xl cursor-pointer'>
						☰
					</div>
				</div>
			</div>
		</header>
	)
}

export default Header
