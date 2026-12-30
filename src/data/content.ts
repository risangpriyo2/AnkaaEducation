import {
  CalendarClock,
  Layers,
  MessageSquareText,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export const coreValues: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Personalized Learning",
    text: "Learning experiences designed around individual needs and goals.",
    icon: UserRound,
  },
  {
    title: "Structured Curriculum",
    text: "Systematic learning materials aligned with specific learning objectives.",
    icon: Layers,
  },
  {
    title: "Feedback & Evaluation",
    text: "Constructive feedback and evaluation to support continuous improvement.",
    icon: MessageSquareText,
  },
  {
    title: "Flexible Learning",
    text: "Flexible learning options through Group and Private programs where available.",
    icon: CalendarClock,
  },
];

export const symbolMeanings = [
  {
    title: "Broad horizons of learning",
    text: "Eight directions, for the breadth of opportunities open to every learner.",
  },
  {
    title: "Growth and acceleration",
    text: "One blade is split in two, marking progress toward something higher.",
  },
  {
    title: "A foundation of knowledge and values",
    text: "Every blade meets at a single center, the base each path is built on.",
  },
  {
    title: "Consistency and direction",
    text: "Eight equal blades, set 45 degrees apart, hold a steady course.",
  },
];

export const mission = [
  "Provide structured and relevant learning programs.",
  "Support individual development through personalized guidance.",
  "Deliver constructive feedback and continuous evaluation.",
  "Create accessible and flexible learning experiences.",
  "Encourage learners to pursue their ambitions with confidence and direction.",
];
