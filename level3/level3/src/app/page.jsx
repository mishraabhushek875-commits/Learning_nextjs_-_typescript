'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'

const page = () => {
  const router=useRouter()
  return (
    <div>
      <ul>
       <Link href={"/"} ><li>Home</li></Link> 
       <Link href={"/about"} ><li>About</li></Link> 
       <Link href={"/contact"} ><li>Contact</li></Link> 
        
        
      </ul>
      {/*yha par ye jo router hai iska functiins ka use krek hum navigate krenge  use krenge router (next/navigation wala yeimport krte wakht dhyan rkhna thekhai ) */}
      <button onClick={()=>router.push("/about")}
      > go to google</button>
      
    </div>
  )
}

export default page
