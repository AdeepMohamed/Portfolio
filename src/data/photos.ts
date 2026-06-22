export interface Photo {
  id: string;
  src: string;
  caption: string;
  category: string;
}

export const photos: Photo[] = [
  {
    id: "comp-env-poster",
    src: "/competitions/world_environment_day_poster_1st_prize.jpg",
    caption: "First Prize - World Environment Day Poster Presentation",
    category: "First Prize"
  },
  {
    id: "comp-idea-pitch",
    src: "/competitions/idea_pattarai_pitch_3rd_prize.jpg",
    caption: "Third Prize - Idea Pitching (IDEA PATTARAI by KIIC)",
    category: "Third Prize"
  },
  {
    id: "comp-theervuathon",
    src: "/competitions/psg_theervuathon_participation.jpg",
    caption: "தீர்வு'ATHON 2025 Inter-Collegiate Pitching Competition",
    category: "Participation"
  },
  {
    id: "comp-math-feast",
    src: "/competitions/math_feast_quiz_3rd_prize.jpg",
    caption: "Third Prize - MATH FEAST 2025 Quiz Competition",
    category: "Third Prize"
  },
  {
    id: "comp-entrepreneurship",
    src: "/competitions/entrepreneurship_poster_3rd_prize.jpg",
    caption: "Third Prize - Entrepreneurship & Innovation Poster Presentation",
    category: "Third Prize"
  },
  {
    id: "cert-personality-management",
    src: "/competitions/personality_management_course.jpg",
    caption: "Value-Added Course on Personality Management Certificate",
    category: "Training"
  },
  {
    id: "cert-r-programming",
    src: "/competitions/r_programming_training.jpg",
    caption: "R Programming Hands-on Skill Development Certificate",
    category: "Training"
  }
];
