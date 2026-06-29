import Image from 'next/image'
import React from 'react'

const LoginSide = () => {
  return (
    <div className='w-full h-screen flex justify-center items-center p-5 flex-col'>
        <div className='flex justify-center items-center flex-col gap-5'>
       <h1 className="text-5xl font-bold  flex justify-end items-center gap-2 ">
  Welcome Back!
</h1>

<p className="mt-6 text-lg  max-w-md leading-8">
  Sign in to access your account, continue shopping, manage your listings, and
  enjoy a seamless buying and selling experience on ReShop.
</p>
        </div>
<div className=''>
<Image src="/images/others/login-bg.png" alt="side Image" width={400} height={400} className='object-cover'/>
</div>
    </div>
  )
}
export default LoginSide