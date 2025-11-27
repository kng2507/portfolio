import Image from "next/image";

const Projects = () => {
    return (
        <div className="pt-16 pb-16">
            <h1 className="text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white">
                My <span className="text-cyan-300">projects</span>
            </h1>
            <div className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
                <div
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="0"
                >
                    {/* 1st project */}
                    <Image
                        src='/images/api_project.jpg'
                        alt="img"
                        width={800}
                        height={750}
                        className="rounded-lg"
                    />
                    <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
                        API
                    </h1>
                    <h1 className="pt-2 font-medium text-white/80">
                        CRUD products
                    </h1>
                </div>
                <div
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="100"
                >
                    {/* 2nd project */}
                    <Image
                        src='/images/landingPage_project.jpg'
                        alt="img"
                        width={800}
                        height={750}
                        className="rounded-lg"
                    />
                    <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
                        Landing Page
                    </h1>
                    <h1 className="pt-2 font-medium text-white/80">
                        Design, add products to Card
                    </h1>
                </div>
                <div
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="200"
                >
                    {/* 3rd project */}
                    <Image
                        src='/images/portfolio.jpg'
                        alt="img"
                        width={800}
                        height={750}
                        className="rounded-lg"
                    />
                    <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
                        Portfolio
                    </h1>
                    <h1 className="pt-2 font-medium text-white/80">
                        CV myself
                    </h1>
                </div>
            </div>
        </div>
    );
};
export default Projects;