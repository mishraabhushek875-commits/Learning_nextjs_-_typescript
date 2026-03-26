import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div>
      ye  hai humara about page 
      {/*ye wali image public folder me hai to isko hum arma se by deualt use kr skte hai p ar */}
      <Image src={"/vercel.svg"} alt='vercel' width={200} height={200}/>

      {/*ye wali imagehumne outer source se utgai to phle isko conigj.mjs wali file meisko hume isko outes hostname ko impot krnahoga */}
      <Image src={"https://plus.unsplash.com/premium_photo-1683910767532-3a25b821f7ae?q=80&w=808&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt='vercel' width={200} height={200}/>
    </div>
  )
}

export default page
