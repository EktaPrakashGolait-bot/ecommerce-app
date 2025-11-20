import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mx-40 text-sm'>

                <div>
                    <img src={assets.logo} className='mb-5 w-32' alt='' />
                    <p className='w-full md:w-2/1 text-gray-600'>
                        Free shipping on millions of items. Get the best of Shopping andEntertainment with Prime. Enjoy low prices and great deals on the largest selection of ...</p>
                </div>
                <div>
                    <p className='text-1xl font-medium mb-4'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>PrivacyPolicy</li>
                    </ul>
                </div>

                <div>
                    <p className='text-1xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+91-1800-103-6065</li>
                        <li>contact@Amazone.com</li>

                    </ul>
                </div>
            </div>
            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2025@AmaZone.com -All Rights Reserverd </p>
            </div>
        </div>
    )
}

export default Footer
