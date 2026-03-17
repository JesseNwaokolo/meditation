type Topic = {
  id: string;
  text: string;
  textColor: string;
  backgroundColor: string;
  image: any;
};

export const TopicData: Topic[] = [
  {
    id: "1",
    text: "Reduce Stress",
    textColor: "#FEE6C6",
    backgroundColor: "#8E97FD",
    image: require("@/assets/images/reduce-stress.png"),
  },
  {
    id: "2",
    text: "Improve performance",

    textColor: "#efefef",
    backgroundColor: "#FA6E5A",
    image: require("@/assets/images/improve-performance.png"),
  },
  {
    id: "3",
    text: "Increase Happiness",
    textColor: "#3F414E",
    backgroundColor: "#FEB18F",
    image: require("@/assets/images/increase-happiness.png"),
  },

  {
    id: "4",
    text: "Reduce Anxiety",
    textColor: "#3F414E",
    backgroundColor: "#FFCF86",
    image: require("@/assets/images/reduce-anxiety.png"),
  },

  {
    id: "5",
    text: "Personal Growth",
    textColor: "#FEE6C6",
    backgroundColor: "#6CB28E",
    image: require("@/assets/images/personal-growth.png"),
  },

  {
    id: "6",
    text: "Better Sleep",
    textColor: "#fff",
    backgroundColor: "#3F414E",
    image: require("@/assets/images/better-sleep.png"),
  },
];
;
