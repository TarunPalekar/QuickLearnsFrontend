import React from "react";
export default function Foot(){
    return (
        <div className="flex flex-col bg-richblack-800 h-20 w-screen items-center pt-10">
            <div className="h-[1px] w-[1200px]  bg-blue-800">j</div>
            <div className="flex flex-row  w-screen">
                <div className="flex flex-row w-[50%] gap-3 pl-5 pt-3 " >
                    <div className="text-[10px] text-richblack-400 gap-2"><span>Privacy Policy</span><span>|</span></div>
                    <div className="text-[10px] text-richblack-400 gap-2"><span>Cookie Policy </span><span>|</span></div>
                    <div className="text-[10px] text-richblack-400 gap-2">Terms</div>


                </div>
                <div className="flex flex-row w-[50%] gap-3 pl-5 pt-3 text-sm text-richblack-400 pl-[25rem] ">
                    Made by Tarun Palekar 

                </div>
            </div>

        </div>
    )
}