import { useState } from "react";
import { HiOutlineMail } from "react-icons/hi";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <header className="flex justify-between items-center p-6 relative">
            <div className="flex items-center gap-2">
                <span className="p-1 bg-gray-50/80 rounded-full"><HiOutlineMail className="text-black" /></span>
                <span>hello@dev.com</span>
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
        </header>
    )
}

export default Navbar