import React from 'react'

const Button = () => {
  return (
    <>
    {/* buttons */}
          <div className=" lg:w-[40%] md:w-[80%] sm:w-[90%] ml-[50px] flex gap-[20px] flex-wrap flex-row my-4">
            <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Fintech & DeFi</button>
            <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Healthcare</button>
            <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Saas & Enterprise</button>
            <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Gaming & Metaverse</button>
            <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Supply Chain & Logistics</button>
            <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Ecommerce</button>
    
          </div>
          </>
  )
}

export default Button
