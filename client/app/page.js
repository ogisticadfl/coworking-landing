"use client"
import Image from "next/image";
import { useState, useEffect } from "react";
import { coworkingPlans } from "./utils/api";

export default function Home() {

const [plans, setPlans] = useState([])

useEffect(() => {

    coworkingPlans().then((resp) => {
          setPlans(resp.data);
         
        });
  
}, [])

console.log(plans);




  return (
    <div className="">
      
    </div>
  );
}
