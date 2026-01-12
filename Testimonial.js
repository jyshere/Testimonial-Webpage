 import React from "react";
 import Card from "./Card";
 import {FiChevronLeft,FiChevronRight} from'react-icons/fi';
 import {useState} from 'react';

 const Testimonial=({reviews})=>{
    const [index,setIndex]=useState(0);

    function leftShiftHandler() {
        if(index-1<0)
        {
            setIndex(reviews.length-1);
        }
        else{
            setIndex(index-1);
        }
    }
    function rightShiftHandler(){
        if(index+1>=reviews.length)
        {
            setIndex(0);
        }
        else{
            setIndex(index+1);
        }

    }
    function surpriseHandler()
    {
        let randomIndex=Math.floor(Math.random()* reviews.length);//to get and integer number
        setIndex(randomIndex);
    }
    return(
        <div className=" md:w-[700px] bg-white flex flex-col justify-center items-center mt-10 p-10 transition-all duration-700 hover:shadow-xl">
            <Card review={reviews[index]}/>
            <div className=" flex  text-3xl mt-5  gap-3 text-violet-400 text-center text-bold">
                <button onClick={leftShiftHandler}
                className="cursor-pointer hover:text-violet-500">
                    <FiChevronLeft/>
                </button>
                <button onClick={rightShiftHandler}
                className="cursor-pointer hover:text-violet-500">
                    <FiChevronRight/>
                </button>
            </div>
            <div className="text-center bg-violet-400 hover:bg-violet-500 transition-all duration-200  mx-auto rounded-md px-10 py-2 font-bold cursor-pointer text-lg">
                <button onClick={surpriseHandler}
                className="text-white">Suprise me</button>
            </div>
        </div>
        
    )
 }
 export default Testimonial