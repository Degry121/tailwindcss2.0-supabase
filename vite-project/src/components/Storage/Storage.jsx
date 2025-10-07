import React from 'react'
import StorageIcon from './img/storage.svg'
import FrameImg from './img/Frame.png'
import KeyIcon from './img/key.svg'
import ProgressIcon from './img/progres.svg'
import CentIcon from './img/cent.svg'
import FrameCheck from './img/Frame (4).svg'

const Storage = () => {
	return (
		<section className='bg-[#181818] text-white py-20 px-6 lg:px-16 xl:px-24 overflow-hidden'>
			<div className='max-w-[1920px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-16'>
				<div className='max-w-xl'>
					<div className='flex items-center space-x-2 mb-5'>
						<div className='p-2 rounded-md'>
							<img
								src={StorageIcon}
								alt='Storage'
								className='h-[44px] w-[44px]'
							/>
						</div>
						<span className='text-gray-300 text-sm font-medium'>Storage</span>
					</div>

					<h1 className='text-4xl md:text-5xl font-bold leading-tight mb-6'>
						Store and serve <br /> any type of digital content
					</h1>

					<p className='text-gray-400 text-base leading-relaxed mb-8 max-w-md'>
						An open source Object store service with unlimited scalability, for
						any file type.
						<br />
						<br />
						With custom policies and permissions that are familiar and easy to
						implement.
					</p>

					<button className='bg-[#24B47E] hover:bg-[#1ea371] text-white px-6 py-3 rounded-md text-sm font-semibold transition'>
						Start a project
					</button>

					<div className='grid grid-cols-1 sm:grid-cols-3 gap-10 mt-20'>
						<div>
							<div className='flex items-center mb-3'>
								<div className='flex items-center space-x-2'>
									<img
										src={StorageIcon}
										alt='Interoperable'
										className='h-[26px] w-[26px]'
									/>
									<span className='text-gray-400 text-lg font-semibold'>×</span>
									<img
										src={KeyIcon}
										alt='Interoperable'
										className='h-[26px] w-[26px]'
									/>
									<span className='text-gray-400 text-lg font-semibold'>×</span>
									<img
										src={CentIcon}
										alt='Interoperable'
										className='h-[26px] w-[26px]'
									/>
								</div>
							</div>
							<span className='text-white font-medium block mb-3.5 text-base'>
								Interoperable
							</span>
							<p className='text-gray-400 text-sm leading-relaxed'>
								Integrates well with the rest of Supabase ecosystem, including
								Auth and Postgres.
							</p>
						</div>

						<div>
							<div className='flex items-center mb-3'>
								<img
									src={ProgressIcon}
									alt='Lightning fast'
									className='h-[26px] w-[26px]'
								/>
							</div>
							<span className='text-white font-medium block mb-3.5 text-base'>
								Lightning fast
							</span>
							<p className='text-gray-400 text-sm leading-relaxed'>
								Thin API server layer that leverages Postgres’ permissions and
								performance.
							</p>
						</div>

						<div>
							<div className='flex items-center mb-3'>
								<img
									src={FrameCheck}
									alt='Dependable'
									className='h-[26px] w-[26px]'
								/>
							</div>
							<span className='text-white font-medium block mb-3.5 text-base'>
								Dependable
							</span>
							<p className='text-gray-400 text-sm leading-relaxed'>
								Enterprise-level scalability and durability.
							</p>
						</div>
					</div>
				</div>

				<div className='relative w-full max-w-[600px] flex justify-center items-center'>
					<img
						src={FrameImg}
						alt='Storage preview'
						className='rounded-xl shadow-lg w-[400px] md:w-[500px] lg:w-[600px] object-cover'
					/>
				</div>
			</div>
		</section>
	)
}

export default Storage
