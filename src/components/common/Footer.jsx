import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaYoutube } from "react-icons/fa";
import { FooterLink2 } from "../../data/footer-links";

export default function Footer() {
    const subject = FooterLink2[0].links;
    const language = FooterLink2[1].links;
    const building = FooterLink2[2].links;
    return (
        <div className="flex flex-row w-screen bg-richblack-800 pt-5 lg:flex flex-row  ">
            <div className="flex flex-row  w-[50%]  list-none  ">
                <div className="text-2xl text-richblack-100 font-mono  pl-10 font-bold  ">Quick Learns
                    <ul>
                        <li className="text-lg mt-5 text-richblack-50 ">Company</li>
                        <li className="text-[14px] text-richblack-400">About</li>
                        <li className="text-[14px] text-richblack-400">Carrers</li>
                        <li className="text-[14px] text-richblack-400">Affiliates</li>
                    </ul>
                    <div className="flex flex-row gap-x-3 pt-3">
                        <FaFacebook />
                        <FaGoogle />
                        <CiTwitter />
                        <FaYoutube />


                    </div>
                </div>

                <div className="text-lg text-richblack-50 font-mono  pl-5 gap-5 text-lg " >Resources
                    <ul className='text-sm   '>
                        <li className="text-12px font-none text-richblack-400 pt-3">Articles</li>
                        <li className="text-12px font-none text-richblack-400 pt-3">Blog</li>
                        <li className="text-12px font-none text-richblack-400 pt-3">chart sheet</li>
                        <li className="text-12px font-none text-richblack-400 pt-3">Code Challenges</li>
                        <li className="text-12px font-none text-richblack-400 pt-3">Docs</li>
                        <li className="text-12px font-none text-richblack-400 pt-3">Projects</li>
                        <li className="text-12px font-none text-richblack-400 pt-3">videos</li>
                        <li className="text-12px font-none text-richblack-400 pt-3">Workspaces</li>
                    </ul>
                    <ul className=''>
                        <li className=" mt-14 pt-5 text-richblack-50">Support</li>
                        <li className="pt-2 text-sm text-richblack-400">Help center</li>
                    </ul>
                </div>
                <div className="text-lg text-richblack-50 font-mono  pl-5 gap-10 ml-14">Plans

                    <ul>
                        <li className="text-sm text-richblack-400 gap-5 pt-3">Paid Memberships</li>
                        <li className="text-sm text-richblack-400 gap-5 pt-3">For students</li>
                        <li className="text-sm text-richblack-400 gap-5 pt-3">Business Solutions</li>
                    </ul>
                    <ul>
                        <li className="text-lg text-richblack-50 mt-7 ">Community</li>
                        <li className="text-sm text-richblack-400 pt-3 gap-5">Forums</li>
                        <li className="text-sm text-richblack-400 pt-3 gap-5">Chapters</li>
                        <li className="text-sm text-richblack-400 pt-3 gap-5">Events</li>
                    </ul>
                </div>
            </div>
            <div className="h-[500] w-[1px]  bg-blue-800"></div>
            <div className="flex flex-row  max-w-[50%]  ">
                <div className="text-lg text-richblack-50 font-mono ml-5  pl-5 ">Subject
                    <ul>
                        {subject.map((items, index) => {
                            return (
                                <a href={items.link}><li className="text-sm text-richblack-400 pt-3 gap-5"> {items.title} </li></a>)

                        })}
                    </ul>
                </div>
                <div className="text-lg text-richblack-50 font-mono ml-7 pl-5 " >Language
                    <ul>
                        {language.map((items, index) => {
                            return (
                                <a href={items.link}><li className="text-sm text-richblack-400 pt-3 gap-5"> {items.title} </li></a>)

                        })}
                    </ul>
                </div>
                <div className="text-lg text-richblack-50 font-mono ml-10 pl-5 " >Carrer building
                    <ul>
                        {building.map((items, index) => {
                            return (
                                <a href={items.link}><li className="text-sm text-richblack-400 pt-3 gap-5"> {items.title} </li></a>)

                        })}
                    </ul>
                </div>
            </div>





        </div>
    )
}