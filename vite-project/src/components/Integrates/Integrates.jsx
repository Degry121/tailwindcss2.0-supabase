import React from 'react'
import arrowup from './img/arrowup.svg'
import code1 from './img/code1.png'
import copy1 from './img/copy1.svg'

const Integrates = () => {
	return (
		<section className='bg-[#181818] text-white py-20 px-6 lg:px-16 xl:px-24 border-b border-[#2A2A2A]'>
			<div className='max-w-[1200px] mx-auto flex flex-col lg:flex-row items-start justify-between gap-12'>
				<div className='lg:w-1/2 w-full'>
					<h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-8 '>
						Integrates natively with Supabase Auth
					</h2>
					<p className='text-gray-300 text-base leading-relaxed mb-6'>
						Using Postgres Row Level Security to create Object access rules.
					</p>
					<p className='text-gray-400 text-base leading-relaxed mb-8'>
						Storage Authorization is built around Postgres so that you can use
						any combination of SQL, Postgres functions, and even your own
						metadata to write policies.
					</p>
					<button className='flex items-center gap-2 bg-[#222222] hover:bg-[#2a2a2a] text-gray-200 text-sm font-medium px-4 py-2 rounded-md transition'>
						<img src={arrowup} alt='Explore' className='w-4 h-4' />
						Explore documentation
					</button>
				</div>

				<div className='lg:w-1/2 w-full flex flex-col items-center'>
					<div className='rounded-lg w-full max-w-lg overflow-hidden'>
						<div className='flex border-b border-[#2A2A2A] overflow-x-visible'>
							{[
								'Public access to a bucket',
								'Public access to a folder',
								'Authenticated access to a buck',
							].map((tab, i) => (
								<button
									key={tab}
									className={`whitespace-nowrap px-4 py-2 text-xs font-medium transition flex-shrink-0 ${
										i === 0
											? 'bg-[#2A2A2A] text-white'
											: 'text-gray-400 hover:text-white hover:bg-[#181818]'
									}`}
								>
									{tab}
								</button>
							))}
						</div>
						<div className='border border-[#2A2A2A]'>
							<div className='relative bg-[#181818] p-4 '>
								<img
									src={code1}
									alt='Code example'
									className='rounded-md w-full object-contain'
								/>
								<button className='absolute top-4 right-4 border border-[#666666] px-3 py-1 rounded-md flex items-center gap-2 text-xs text-white bg-transparent hover:bg-[#222] transition'>
									<img src={copy1} alt='Copy' className='h-3.5 w-3.5' />
									Copy
								</button>
							</div>
							<div className='bg-[#181818] p-5'>
								<h3 className='text-sm font-semibold mb-2'>
									Allow public CRUD access to a bucket
								</h3>
								<p className='text-gray-400 text-xs leading-relaxed'>
									This will allow any user access to the bucket named 'avatars'
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Integrates
