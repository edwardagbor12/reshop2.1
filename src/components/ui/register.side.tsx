import Image from 'next/image'
import React from 'react'

const LoginSide = () => {
  return (
    <div className='w-full h-screen flex justify-center items-center p-5 flex-col'>
        <div className='flex justify-center items-center flex-col gap-5'>
            <h1 className="text-5xl font-bold  leading-tight">
  Give Every Item a <span className="text-green-300">Second life.</span>
</h1>

<p className="mt-6 text-lg  max-w-md leading-8">
  Join the ReShop community to buy and sell quality pre-loved items. Save
  money, reduce waste, and connect with trusted buyers and sellers—all from
  one secure marketplace.
</p>
        </div>
<div className=''>
<Image src="/images/others/register.png" alt="side Image" width={400} height={400} className='object-cover'/>
</div>
    </div>
  )
}
export default LoginSide