export const MeditateAudioSuggestions = [
  {
    id: "1",
    title: "7 days of calm",
    image: require("@/assets/images/meditate-image-1.png"),
    height: 210,
  },
  {
    id: "2",
    title: "Anxiety relief",
    image: require("@/assets/images/meditate-image-2.png"),
    height: 167,
  },
  {
    id: "3",
    title: "Calm Ocean Waves",
    image: require("@/assets/images/meditate-image-3.png"),
    height: 167,
  },
  {
    id: "4",
    title: "Sleep Stories",
    image: require("@/assets/images/meditate-image-4.png"),
    height: 210,
  },
  {
    id: "5",
    title: "Prime Sleep",
    image: require("@/assets/images/meditate-image-1.png"),
    height: 167,
  },
  {
    id: "6",
    title: "Kids Sleep Stories",
    image: require("@/assets/images/meditate-image-2.png"),
    height: 210,
  },
];


export type MeditateAudioSuggestionProp = (typeof MeditateAudioSuggestions)[number];