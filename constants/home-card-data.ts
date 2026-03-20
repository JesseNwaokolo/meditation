
export const HomeCards = [
  {
    id: "1",
    image: require("@/assets/images/home-card-1.png"),
    title: "Basics",
    description: "COURSE",
    duration: "3-10 MIN",
    backgrondColor: "#8E97FD",
    durationColor: "#EBEAEC",
    textColor: "#FFECCC",
    startButtonType: "white-bg",
  },
  {
    id: "2",
    image: require("@/assets/images/home-card-2.png"),
    title: "Relaxation",
    description: "MUSIC",
    duration: "3-10 MIN",
    backgrondColor: "#FFC97E",
    durationColor: "#524F53",
    textColor: "#3F414E",
    startButtonType: "black-bg",
  },
]

export type HomeCard = (typeof HomeCards)[number];
