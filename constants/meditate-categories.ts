import { AllIcon, AnxiousIcon, Favourite2Icon, KidsIcon, Sleep2Icon } from "@/components/icons";

export const meditateCategories = [
  {
    id: "1",
    icon : AllIcon,
    name: "All",
  },

  {
    id: "2",
    icon : Favourite2Icon,
    name: "My",
  },

  {
    id: "3",
    icon : AnxiousIcon,
    name: "Anxious",
  },

  {
    id: "4",
    icon : Sleep2Icon,
    name: "Sleep",
  },

  {
    id: "5",
    icon : KidsIcon,
    name: "Kids",
  },
];


export type MeditateCategory = (typeof meditateCategories)[number];
