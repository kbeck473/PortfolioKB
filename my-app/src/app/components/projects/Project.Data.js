export const projectData = [
  {
    title: "Kubernetes Home Lab",
    subtitle: "3D-printed rack with Proxmox and pfSense",
    description:
      "A rack-mounted home lab I built to practice enterprise IT and system administration. It runs Proxmox for virtual machines, TrueNAS for redundant network storage, and a K3S Kubernetes cluster for containers, managed through Rancher. I also host monitoring and game servers on it. A pfSense firewall segments the network, and I connect remotely over VPN.",
    imageSrc: "/images/serverrack.png",
    technologies: [
      { name: "Kubernetes (K3S)", iconSrc: "logos:kubernetes" },
      { name: "Proxmox VE", iconSrc: "simple-icons:proxmox" },
      { name: "pfSense", iconSrc: "simple-icons:pfsense" },
      { name: "3D Printing", iconSrc: "mdi:printer-3d" },
      { name: "Raspberry Pi", iconSrc: "logos:raspberry-pi" },
      { name: "Docker", iconSrc: "logos:docker-icon" },
      { name: "Linux", iconSrc: "logos:linux-tux" },
      { name: "Networking", iconSrc: "mdi:ethernet" },
    ],
  },
  {
    title: "AR+AI CartOptics",
    subtitle: "AR shopping tool with Gen AI",
    description:
      "An AR grocery assistant built with Unity and Snapdragon Spaces, developed in partnership with Qualcomm as student developers. It recognizes products in real time with YOLOv8, then uses generative AI in the cloud to overlay price, nutrition facts, and allergen details.",
    imageSrc: "/images/CartOptics.jpg",
    githubUrl: "https://github.com/kbeck473/CartOptics",
    technologies: [
      { name: "Unity", iconSrc: "mdi:unity" },
      { name: "C#", iconSrc: "devicon:csharp" },
      { name: "Snapdragon Spaces", iconSrc: "simple-icons:qualcomm" },
      { name: "YOLOv8", iconSrc: "simple-icons:yolo" },
      { name: "ONNX", iconSrc: "simple-icons:onnx" },
      { name: "Google Cloud Platform", iconSrc: "logos:google-cloud" },
      { name: "Generative AI", iconSrc: "mdi:robot-excited-outline" },
    ],
  },
  {
    title: "Portfolio Website",
    subtitle: "Next.js Site with CI/CD",
    description:
      "This site. Built with Next.js, React, and Tailwind CSS, with Framer Motion for the animations. Every push to main deploys automatically through Vercel.",
    imageSrc: "/images/porti.png",
    githubUrl: "https://github.com/kbeck473/PortfolioKB",
    technologies: [
      { name: "React", iconSrc: "logos:react" },
      { name: "Next.js", iconSrc: "logos:nextjs-icon" },
      { name: "Tailwind CSS", iconSrc: "logos:tailwindcss-icon" },
      { name: "Radix UI", iconSrc: "simple-icons:radixui" },
      { name: "Framer Motion", iconSrc: "simple-icons:framer" },
      { name: "JavaScript", iconSrc: "logos:javascript" },
      { name: "Vercel", iconSrc: "logos:vercel-icon" },
    ],
  },
  {
    title: "CSUSM Fitness",
    subtitle: "Java Gym Admin Desktop App",
    description:
      "A Java desktop application for fitness facility administrators. Staff can check members in and out, view their status, edit their details, and see current occupancy. Data is stored in MySQL.",
    imageSrc: "/images/csusmfitness.png",
    githubUrl: "https://github.com/kbeck473/CSUSMFitness",
    technologies: [
      { name: "Java", iconSrc: "logos:java" },
      { name: "Swing", iconSrc: "mdi:alpha-s-circle" },
      { name: "MySQL", iconSrc: "logos:mysql" },
      { name: "JDBC", iconSrc: "mdi:database-outline" },
    ],
  },
];
