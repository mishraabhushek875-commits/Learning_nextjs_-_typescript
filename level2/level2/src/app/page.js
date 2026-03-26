
'use client'

import { useState } from "react";

export default  function Home() {
  
  const [name,setName]=useState("ayush")
    return (
    
        <>
        home 2
        {name}
        </>
  );
}
