import React from 'react'
import github from './img/github.svg'
import logo1 from './img/logo1.png'
import moon from './img/moon.svg'
import sun from './img/sun.svg'
import twitter from './img/twitter.svg'

const Footer = () => {
	return (
		<footer className='bg-[#181818] text-gray-300 py-16 px-6 lg:px-16 xl:px-24 '>
			<div className='max-w-[1200px] mx-auto flex flex-col gap-12'>
				<div className='flex flex-col lg:flex-row justify-between gap-12'>
					<div className='flex flex-col items-start space-y-4'>
						<img src={logo1} alt='Supabase logo' className='h-6 w-auto' />
						<div className='flex space-x-4'>
							<a href='#' className='hover:opacity-80 transition'>
								<img src={twitter} alt='Twitter' className='w-5 h-5' />
							</a>
							<a href='#' className='hover:opacity-80 transition'>
								<img src={github} alt='GitHub' className='w-5 h-5' />
							</a>
						</div>
					</div>
					<div className='grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm'>
						<div>
							<h3 className='text-white font-medium mb-3'>Product</h3>
							<ul className='space-y-2'>
								<li>
									<a href='#' className='hover:text-white transition'>
										Database
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Authentication
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Storage
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Functions
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Coming soon
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Pricing
									</a>
								</li>
							</ul>
						</div>

						<div>
							<h3 className='text-white font-medium mb-3'>Resources</h3>
							<ul className='space-y-2'>
								<li>
									<a href='#' className='hover:text-white transition'>
										Support
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Case Studies
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										System Status
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Terms of service
									</a>
								</li>
							</ul>
						</div>

						<div>
							<h3 className='text-white font-medium mb-3'>Developers</h3>
							<ul className='space-y-2'>
								<li>
									<a href='#' className='hover:text-white transition'>
										Documentation
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										API Reference
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Guides
									</a>
								</li>
							</ul>
						</div>

						<div>
							<h3 className='text-white font-medium mb-3'>Company</h3>
							<ul className='space-y-2'>
								<li>
									<a href='#' className='hover:text-white transition'>
										Blog
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Open Source
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Humans.txt
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-white transition'>
										Lawyers.txt
									</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
				<div className='flex flex-col sm:flex-row justify-between items-center border-t border-[#2A2A2A] pt-6 text-xs text-gray-500 gap-4'>
					<p>© Supabase Inc</p>
					<div className='flex items-center gap-3'>
						<img src={sun} alt='Light mode' className='w-4 h-4 opacity-60' />
						<div className='w-9 h-5 bg-[#2A2A2A] rounded-full relative flex items-center justify-between px-1'>
							<div className='absolute left-1 w-3 h-3 bg-gray-400 rounded-full transition-all'></div>
						</div>
						<img src={moon} alt='Dark mode' className='w-4 h-4 opacity-60' />
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
