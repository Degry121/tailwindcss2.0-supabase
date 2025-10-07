import React from 'react'
import cat from './img/cat.svg'
import dashboard from './img/dashboard.png'
import lightning from './img/lightning.svg'

const Dashboard = () => {
	return (
		<section className='bg-[#181818] text-white py-20 px-6 lg:px-16 xl:px-24'>
			<div className='max-w-[1200px] mx-auto'>
				<div className='mb-8 lg:mb-12'>
					<h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4'>
						Sleek dashboard for managing your media </h1>
					<p className='text-gray-400 max-w-2xl'>
						A complete Object Explorer so that any of your team can use. Drag
						and drop uploading, moving objects, and multiple object selection.
					</p>
				</div>

				<div className='flex flex-col lg:flex-row gap-10 items-start'>
					<div className='lg:w-1/2 w-full'>
						<div className='flex flex-wrap gap-2 mb-4'>
							{[
								'File previews',
								'Column view',
								'List view',
								'Multi select actions',
							].map((tab, i) => (
								<button
									key={tab}
									className={`px-4 py-2 rounded-md text-sm font-medium transition ${
										i === 0
											? 'bg-[#2A2A2A] text-white'
											: 'text-gray-400 hover:text-white hover:bg-[#202020]'
									}`}>
									{tab}
								</button>
							))}
						</div>
						<div className='relative rounded-xl overflow-hidden bg-gradient-to-br from-[#002717]/5 to-transparent p-3'>
							<img
								src={dashboard}
								alt='Dashboard preview'
								className='w-full rounded-lg object-cover shadow-2xl'
								style={{ maxHeight: 420 }}
							/>
						</div>
					</div>
					<div className='lg:w-1/2 w-full flex flex-col items-start'>
						<h2 className='text-white font-semibold mb-2 ml-5'>
							File previews
						</h2>
						<p className='text-white text-sm mb-6 ml-5'>
							Preview any media type, including video and<br></br> audio.
						</p>

						<div className='w-full max-w-md border-[#2A2A2A] rounded-lg overflow-hidden mb-6'>
							<div className='px-5 py-4'>
								<h3 className='text-white font-medium'>
									Check out our example app
								</h3>
							</div>

							<div className='px-5 pb-5 pt-0 ml-5 bg-[#1F1F1F]'>
								<div className='rounded-md p-4'>
									<p className='text-white text-sm font-medium mb-2'>
										Profile management example
									</p>
									<p className='text-gray-400 text-xs leading-relaxed mb-2'>
										Update a user account with public profile information,
										including uploading a profile image.
									</p>

									<div className='flex items-center gap-2'>
										<span className='text-gray-400 text-xs'>Created by:</span>
										<img src={lightning} alt='lightning' className='h-6 w-6' />
										<span className='text-white text- '>supabase</span>
									</div>
								</div>
							</div>
						</div>
						<div className='w-full max-w-sm mb-3'>
							<div className='flex items-center justify-between  px-9 py-2 rounded-md'>
								<span className='text-gray-200 text-sm font-medium'>
									nextjs-ts-user-management
								</span>
								<img src={cat} alt='cat' className='h-5 w-5 mr-22' />
							</div>
						</div>
						<div>
							<button className='flex items-center gap-3 bg-[#0070F3] hover:bg-[#0059C9] text-white px-5 py-2 rounded-md text-sm font-semibold transition ml-9'>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									viewBox='0 0 24 20'
									className='w-5 h-5'
									fill='white'
									aria-hidden
								>
									<path d='M8 5v14l11-7z' />
								</svg>
								Deploy
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Dashboard
