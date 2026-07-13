export const fadeInUp = {
    intial: {
        opacity: 0,
        y: 20
    },
    animate: {
        opacity: 1,
        y: 0,
    }
}

export const fadeIn = {
    intal: {
        opacity: 0,
    },
    animate: {
        opacity: 1,
    }
}

export const transitions = {
    default: {
        duration: 0.5,
    },
    delayed: {
        duration: 0.5,
        delay: 0.3,
    },
    slow: {
        duration: 0.8,
    }
}

// name tag animation
export const nameTagAnimation = {
    initial: {
        opacity: 0,
        x: -20,
        rotate: -10
    },
    animate: {
        opacity: 1,
        x: 0,
        rotate: -10,
        y: [-2, 2, -2],
    },
    transition: {
        x: { duration: 0.5, delay: 0.3 },
        y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    }
}

// button animation
export const buttonHover = {
    whileHover: {
        scale: 1.05
    }, whileTap: { scale: 0.95 }
}