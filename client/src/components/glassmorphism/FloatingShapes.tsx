import { motion } from "framer-motion";

export default function FloatingShapes() {
  const shapes = [
    {
      size: 80,
      top: "10%",
      left: "10%",
      delay: 0,
    },
    {
      size: 120,
      top: "60%",
      right: "15%",
      delay: 2,
    },
    {
      size: 60,
      bottom: "20%",
      left: "20%",
      delay: 4,
    },
    {
      size: 100,
      top: "30%",
      right: "40%",
      delay: 1,
    },
  ];

  return (
    <div className="floating-shapes">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="shape"
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
          }}
          animate={{
            y: [0, -10, 5, 0],
            rotate: [0, 1, -1, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
}
