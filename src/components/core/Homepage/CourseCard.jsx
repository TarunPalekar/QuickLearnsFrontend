import { BsFillPeopleFill } from "react-icons/bs";
import { ImTree } from "react-icons/im";



export default function CourseCard({key, cardData, currentCard,setCurrentCard}){
    return(
        <div className={`h-[220px] w-[270px] ${cardData.heading===currentCard?"bg-white text-richblack-800 shadow-2xl scale-105 ":"bg-[radial-gradient(circle_at_top,_#101828,_#4d4f55)] text-richblack-100"} flex flex-col pr-[10px] shadow-xl hover:scale-95 transition-all duration-100  `} onClick={()=>{setCurrentCard(cardData.heading)}} key={key}>
            <div >
                <div className="pt-[15px] font-bold pl-[15px]" >
                    {cardData.heading}

                </div>
                <div  className="pt-[7px] text-md  pl-[15px] h-[110px] ">
                    {cardData.description}

                </div>

            </div>
            <div className="flex flex-row justify-between pt-[45px]  text-sm bg-blue-100 bg-clip-text text-transparent ">
                <div className="flex flex-row gap-x-2 pl-[1px] items-center">
                    <BsFillPeopleFill color={"#101828"}/>

                    {cardData.level}

                </div>
                <div className="flex flex-row gap-x-2">
                    <ImTree color={"#101828"}/>
                    {cardData.lessionNumber} lesson

                </div>

            </div>
        </div>
    )
}