import { IconName } from "../../../components/ui/icon.component";

export interface LeadershipWay {
  icon: IconName;
  title: string;
  text: string;
}

export const leadershipCopy = {
  label: "Engineering leadership",
  thought: "“Can we talk?” is enough. We can figure out the next step together.",
  note: "I’m listening.",
  more: "See the decisions I’ve made",
};

/** The three ways I lead, top to bottom. */
export const leadershipWays: LeadershipWay[] = [
  {
    icon: "talk",
    title: "Make it easy to ask for help",
    text: "You can **bring me a problem before you have a solution**. Sometimes we debug it together. Other times I can get the right people involved to **unblock a decision**.",
  },
  {
    icon: "pull",
    title: "Use code reviews to teach",
    text: "When I suggest a change, **I explain why**. I also run **workshops** so the team can practise together and apply what we learn to the next pull request.",
  },
  {
    icon: "calendar",
    title: "Speak up for the team",
    text: "I meet with our CEO every week. We **agree on priorities**, and I bring up anything the team needs help resolving.",
  },
];
