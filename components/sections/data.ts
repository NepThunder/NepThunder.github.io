export const roles = ["Android apps", "Flutter products", "Rust cores", "backend services"];

export const skills = [
  { name: "Kotlin", icon: "/icons/kotlin.svg" },
  { name: "Flutter", icon: "/icons/flutter.svg" },
  { name: "Rust", icon: "/icons/rust.svg" },
  { name: "Jetpack Compose", icon: "/icons/jetpack-compose.svg" },
  { name: "MediaCodec", icon: "/icons/android.svg" },
  { name: "Node.js", icon: "/icons/nodejs.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
  { name: "Firebase", icon: "/icons/firebase.svg" },
  { name: "Python", icon: "/icons/python.svg" },
  { name: "LangChain", icon: "/icons/langchain.svg" },
  { name: "Oracle Cloud", icon: "/icons/oracle.svg" },
];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

