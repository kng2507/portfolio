import { BiEnvelope, BiMap, BiPhone } from "react-icons/bi";
import { FaFacebook, FaInstagram } from "react-icons/fa";


const Contact = () => {
    return (
        <div className="pt-16 pb-16">
            <div className="w-[90%] md:w-[80%] lg:w-[70%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                {/* text content */}
                <div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-200">
                        Contact me
                    </h1>
                    <p className="text-gray-400 mt-6 text-base sm:text-white">
                        Hello, can you contact me!
                    </p>
                    {/* info */}
                    <div className="mt-7">
                        <div className="flex items-center space-3 mb-4">
                            <BiPhone className="w-9 h-9 text-cyan-300" />
                            <p className="text-xl font-bold text-gray-400">090900333</p>
                        </div>
                        <div className="flex items-center space-3 mb-4">
                            <BiEnvelope className="w-9 h-9 text-cyan-300" />
                            <p className="text-xl font-bold text-gray-400">@gmail.com</p>
                        </div>
                        <div className="flex items-center space-3 mb-4">
                            <BiMap className="w-9 h-9 text-cyan-300" />
                            <p className="text-xl font-bold text-gray-400">Danang, Vietnam</p>
                        </div>
                        {/* social */}
                        <div className="flex items-center mt-8 space-x-3">
                            <div className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 transition-all duration-300">
                                <a
                                    href="https://www.facebook.com/gkhanh2507"
                                    target="_blank"  // mở tab mới
                                    rel="noopener noreferrer" // an toàn cho security
                                >
                                    <FaFacebook className="text-white w-6 h-6" />
                                </a>
                            </div>
                            <div className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-purple-800 hover:to-pink-500 transition-all duration-300">
                                <a
                                    href="https://www.instagram.com/gkhanh_012/"
                                    target="_blank"  // mở tab mới
                                    rel="noopener noreferrer" // an toàn cho security
                                >
                                    <FaInstagram className="text-white w-6 h-6" />
                                </a>
                            </div>
                            <div className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 transition-all duration-300">
                                <FaFacebook className="text-white w-6 h-6" />
                            </div>
                        </div>
                    </div>
                </div>
                {/* form */}
                <div
                    className="md:p-10 p-5 bg-[#131332] rounded-lg"
                >
                    <input
                        type="text"
                        placeholder="Name"
                        className="px-4 py-3.5 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70"
                    />
                    <input
                        type="email"
                        placeholder="Email address"
                        className="px-4 py-3.5 mt-6 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70"
                    />
                    <input
                        type="text"
                        placeholder="Mobile number"
                        className="px-4 py-3.5 mt-6 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70"
                    />
                    <textarea
                        placeholder="Your message"
                        className="px-4 py-3.5 mt-6 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70 h-40"
                    ></textarea>
                    <button className="mt-8 px-12 py-4 bg-blue-950 hover:bg-blue-900 transition-all duration-300 cursor-pointer text-white rounded-full">Send</button>
                </div>
            </div>
        </div>
    );
};
export default Contact;