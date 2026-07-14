import { useState } from "react";
import { HiOutlineMail } from "react-icons/hi";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <header className=" border-b border-gray-500 mx-3">
            <div className="max-w-6xl mx-auto flex justify-between items-center p-6 relative">
                <div className="flex items-center gap-2">
                    <span className="p-1 bg-gray-50/80 rounded-full"><HiOutlineMail className="text-black" /></span>
                    <span className={`${isMenuOpen ? "hidden" : "block"}`}>hello@dev.com</span>
                </div>

                {/* mobile menu */}
                <div className="md:hidden z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <div className={`w-6 h-0.5 bg-gray-300 transition-all ${isMenuOpen ? 'rotate-45 translate-1.5' : ''}`}></div>
                    <div className={`w-6 h-0.5 bg-gray-300 my-1.5 transition-all ${isMenuOpen ? 'opacity-0' : ' '}`}></div>
                    <div className={`w-6 h-0.5 bg-gray-300 my-1.5 transition-all ${isMenuOpen ? '-rotate-45 -translate-1.5' : ''}`}></div>
                </div>

                {/* desktop menu */}
                <nav className="hidden md:block">
                    <ul className="flex space-x-6">
                        <li>
                            <a href="#" className="text-gray-300 hover:text-white" >LinkedIn</a>
                            <span className="ml-2 text-gray-300"> /</span>
                        </li>
                        <li>
                            <a href="#" className="text-gray-300 hover:text-white" >Dribble</a>
                            <span className="ml-2 text-gray-300"> /</span>
                        </li>
                        <li>
                            <a href="#" className="text-gray-300 hover:text-white" >Instagram</a>
                        </li>
                    </ul>
                </nav>


                {/* mobile menu content */}
                <nav className={`fixed md:hidden top-0 right-0 h-screen w-64 bg-black/95 transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex items-center justify-center z-30`}>
                    <ul className="flex flex-col space-y-8 text-center">
                        <li> <a onClick={() => setIsMenuOpen(false)} href="#" className="text-gray-300   hover:text-white text-xl" ></a>LinkedIn </li>
                        <li> <a onClick={() => setIsMenuOpen(false)} href="#" className="text-gray-300   hover:text-white text-xl" ></a> Dribble </li>
                        <li> <a onClick={() => setIsMenuOpen(false)} href="#" className="text-gray-300   hover:text-white text-xl" ></a> Instagram </li>
                    </ul>
                </nav>
                {/* overlay */}
                {isMenuOpen && (
                    <div className="fixed md:hidden inset-0 bg-black/50 z-30" onClick={() => setIsMenuOpen(false)}></div>
                )}
            </div>

        </header>
    )
}

export default Navbar