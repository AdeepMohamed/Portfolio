export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
  year: string;
}

export const projects: Project[] = [
  {
    id: "01",
    title: "Intelligent Marine Microscopy System",
    description: "An embedded edge AI solution that automates the identification and classification of marine organisms using custom computer vision models. Built for real-time classification at the edge on NVIDIA Jetson Nano.",
    stack: ["Python", "PyTorch", "OpenCV", "Jetson Nano", "Numpy"],
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://github.com/AdeepMohamed78",
    repoUrl: "https://github.com/AdeepMohamed78",
    year: "2026"
  },
  {
    id: "02",
    title: "MediVault // AI Medical Records",
    description: "AI-powered medical record management platform featuring secure cryptographic authentication, intelligent diagnostic transcription summarizing, and encrypted document storage.",
    stack: ["Next.js", "Django REST", "Python", "Supabase", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://github.com/AdeepMohamed78",
    repoUrl: "https://github.com/AdeepMohamed78",
    year: "2025"
  },
  {
    id: "03",
    title: "aiQubit // Student Innovation Hub",
    description: "A collaborative student innovation and AI community platform, enabling collaborative code sharing, real-time brainstorm workspaces, and AI tool integrations.",
    stack: ["React.js", "Node.js", "Express", "PostgreSQL", "Socket.io"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://github.com/AdeepMohamed78",
    repoUrl: "https://github.com/AdeepMohamed78",
    year: "2025"
  },
  {
    id: "04",
    title: "Smart Yoga Mat Posture Auditor",
    description: "An AI and IoT-based interactive mat for posture correction. Feeds real-time spatial weight distribution sensor logs alongside computer vision pose coordinates to guide fitness routines.",
    stack: ["Flask", "Python", "JavaScript", "MediaPipe", "IoT / ESP32"],
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://github.com/AdeepMohamed78",
    repoUrl: "https://github.com/AdeepMohamed78",
    year: "2025"
  },
  {
    id: "05",
    title: "Smart Waste Segregation Classifier",
    description: "An automated intelligent waste sorting classifier utilizing deep learning neural networks to distinguish and categorize recyclable materials, reducing landfill contaminations.",
    stack: ["Python", "TensorFlow", "Flask", "Raspberry Pi", "OpenCV"],
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://github.com/AdeepMohamed78",
    repoUrl: "https://github.com/AdeepMohamed78",
    year: "2024"
  }
];
