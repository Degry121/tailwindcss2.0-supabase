import React from 'react'
import arrows from './img/arrows.svg'
import code from './img/code.png'
import copy from './img/copy.svg'
import wifi from './img/wifi.svg'

const Simple = () => {
	return (
		<section className='bg-[#181818] text-white py-20 px-6 lg:px-16 xl:px-24'>
			<div className='max-w-[1200px] mx-auto flex flex-col lg:flex-row items-start justify-between gap-12'>
				{/* Левая часть */}
				<div className='lg:w-1/2 w-full'>
					<h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4'>
						Simple and convenient APIs
					</h2>

					<p className='text-white text-base leading-relaxed mb-6'>
						Built from the ground-up for interoperable authentication.
						<br />
						<br />
						Fast and easy to implement using our powerful library clients. Asset
						optimization and image transformation coming soon!
					</p>

					{/* Иконки */}
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10'>
						<div className='flex flex-col space-y-3'>
							<img src={wifi} alt='CDN' className='h-8 w-8' />
							<span className='font-semibold text-white text-lg'>
								CDN integration
							</span>
							<p className='text-gray-400 text-sm leading-relaxed'>
								Serve from the edge to reduce latency.
							</p>
							<button className='bg-[rgba(49,130,206,0.1)] text-[#4299E1] text-xs font-medium px-3 py-1 rounded-full w-fit'>
								Coming soon
							</button>
						</div>

						<div className='flex flex-col space-y-3'>
							<img src={arrows} alt='Auto transform' className='h-8 w-8' />
							<span className='font-semibold text-white text-lg'>
								Auto transformation & optimisation
							</span>
							<p className='text-gray-400 text-sm leading-relaxed'>
								Resize and compress your media before you serve it.
							</p>
							<button className='bg-[rgba(49,130,206,0.1)] text-[#4299E1] text-xs font-medium px-3 py-1 rounded-full w-fit'>
								Coming soon
							</button>
						</div>
					</div>
				</div>

				{/* Правая часть */}
				<div className='lg:w-1/2 w-full flex flex-col items-center'>
					<div className='rounded-lg w-full max-w-lg overflow-hidden'>
						{/* Вкладки */}
						<div className='flex border-b border-[#2A2A2A] overflow-x-visible'>
							<div className='flex min-w-0'>
								{[
									'Upload a file',
									'Download a file',
									'List files',
									'Move and rename files',
									'Delete files',
								].map((tab, i) => (
									<button
										key={tab}
										className={`whitespace-nowrap px-4 py-2 text-sm font-medium transition flex-shrink-0 ${
											i === 0
												? 'bg-[#2A2A2A] text-white'
												: 'text-gray-400 hover:text-white hover:bg-[#181818]'
										}`}
									>
										{tab}
									</button>
								))}
							</div>
						</div>

						{/* Код */}
						<div className='relative bg-[#181818] p-4'>
							<img
								src={code}
								alt='Code example'
								className='rounded-md w-full object-contain'
							/>
							<button className='absolute top-4 right-4 border border-[#666666] px-3 py-1 rounded-md flex items-center gap-2 text-xs text-white bg-transparent hover:bg-[#222] transition'>
								<img src={copy} alt='Copy' className='h-3.5 w-3.5' />
								Copy
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Simple
