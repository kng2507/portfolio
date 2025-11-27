import React from "react";
import ResumeCard from "./ResumeCard";
import { FaLaptopCode, FaPen } from "react-icons/fa";
import { BiBadgeCheck } from "react-icons/bi";


const Resume = () => {
    return (
        <div className="pt-20 pb-16">
            <div className="w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-2 gap-10">
                {/* work part */}
                <div className="text-3xl sm:text-exl font-bold text-white">
                    <h1>
                        My Work <span className="text-cyan-300">Experience</span>
                    </h1>
                    <div
                        className="mt-10"
                        data-aos="zoom-in"
                        data-aos-anchor-placement="top-center"
                    >
                        <ResumeCard
                            Icon={FaLaptopCode}
                            role="Intern Front-end Dev at..."
                            desciption="Learn and practice about React, Typescript, NextJS" />
                        <ResumeCard
                            Icon={FaPen}
                            role="Intern Design at..."
                            desciption="Design on Figma"
                        />
                    </div>
                </div>
                {/* education */}
                <div className="text-3xl sm:text-exl font-bold text-white">
                    <h1>
                        My <span className="text-cyan-300">Education</span>
                    </h1>
                    <div
                        className="mt-10"
                        data-aos="zoom-out"
                        data-aos-anchor-placement="top-center"
                        data-aos-delay="300"
                    >
                        <ResumeCard
                            Icon={BiBadgeCheck}
                            role=" University of Science and Education, the University of Da Nang"
                            date="Jan 2020-"
                            desciption="My major is Information Technology"
                        />

                        {/* <ResumeCard Icon={FaPen} role="Design" /> */}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Resume;