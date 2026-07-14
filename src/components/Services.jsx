import { motion } from "framer-motion"
import { BiPencil } from "react-icons/bi"
import { BsPhone } from "react-icons/bs"
import { MdOutlineDesignServices } from "react-icons/md"
import { TbCode } from "react-icons/tb"
import { fadeInUp, transitions } from "../utils/animations"



const Services = () => {
    const services = [
        {
            icon: <BiPencil className="text-2xl" />,
            title: "UX & UI",
            description: "Designing interfaces that are intuitive, efficient, and enjoyable to use."
        },
        {
            icon: <BsPhone className="text-2xl" />,
            title: "Web & Mobile App",
            description: "Transforming ideas into exceptional web and mobile app experiences."
        },
        {
            icon: <MdOutlineDesignServices className="text-2xl" />,
            title: "Design & Creative",
            description: "Crafting visually stunning designs that connect with your audience."
        },
        {
            icon: <TbCode className="text-2xl" />,
            title: "Development",
            description: "Bringing your vision to life with the latest technology and design trends."
        },

    ]
    return (
        <section className="py-20 px-4 md:px-6  bg-[#0D0D0D]">
            <motion.div
                variants={fadeInUp}
                initial="intial"
                animate="animate"
                transition={{ ...transitions.default }}
                className="max-w-6xl mx-auto text-center mb-16">
                <h2 className="text-2xl md:text-3xl mb-1">
                    <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 text-transparent bg-clip-text">Collaborate with brands</span>
                    <span className="text-gray-500 md:text-[28px]"> and agencies to</span>
                    <span className="md:text-[27px] bg-gradient-to-r from-gray-200 via-gray-400 to-gray-500 text-transparent bg-clip-text block">create impactful results.</span>
                </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {
                    services.map((service, index) => {
                        return (
                            <motion.div
                                variants={fadeInUp}
                                initial="intial"
                                animate="animate"
                                transition={{ ...transitions.default, delay: 0.2 * index }}
                                key={index} className="bg-black/30 backdrop-blur-sm border border-gray-800 rounded-lg p-6  hover:border-gray-700 transition-color">
                                <span className="inline-block mb-4 p-3 bg-gray-800/50 rounded-lg ">{service.icon}</span>
                                <h3 className="text-lg font-medium text-white mb-2">{service.title}</h3>
                                <p className="text-gray-400 text-sm">{service.description}</p>
                            </motion.div>
                        )
                    })
                }
            </div>
        </section>
    )
}

export default Services