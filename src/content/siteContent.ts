import memory1 from "@/assets/memory1.jpg";
import memory2 from "@/assets/memory2.jpg";
import memory3 from "@/assets/memory3.jpg";

export const letterParagraphs = [
  "What to say… I've told you everything already, but one thing I want to say again…\nPeople say loving someone is the hardest part, but for me, it was never hard.\nIt's like breathing… like waves reaching the shore.",
  "You are that one missing piece in my life that can never be filled without you.\nI'm just happy that you came into my life 😊",
  "You don't even know how precious you are…\nThe most pure-hearted soul I've ever seen.\nWhat made me fall deeper for you is your innocence… just you being YOU.",
  "I may joke a lot 😁 but deep down you know what's true…\nSome things I can't say in front of everyone 🙃",
  "One thing for sure — we may not be perfect, but we are the best.\nI couldn't even imagine something better 🙂",
  "I don't know what the future holds…\nBut let's make the best memories until then…\nAnd live every day like it's the last.",
  "Nan gubbi… no matter how much I write, it's never enough.\nLet me tell you one secret —\nI'll do anything just to see you smile 😊",
  "Happy Birthday, my gubbi 🧡\nStay the same… never change.\nThat's all I wish for 😌",
  "Always keep smiling… even if I say it a thousand times 🤦🏻‍♂️🐧",
  "Okay taata subbi 👋🏻",
] as const;

// Replace the files in /public/memories with your own photos and keep the same filenames.
export const memoryGallery = [
  {
    src: "/memories/photo-1.jpg",
    fallbackSrc: memory1,
    alt: "A favorite memory together.",
    caption: "the little moments",
    rotate: "-rotate-2",
  },
  {
    src: "/memories/photo-2.jpg",
    fallbackSrc: memory2,
    alt: "A favorite sunset memory together.",
    caption: "every sunset with you",
    rotate: "rotate-1",
  },
  {
    src: "/memories/photo-3.jpg",
    fallbackSrc: memory3,
    alt: "A dreamy memory together.",
    caption: "dreaming together",
    rotate: "-rotate-1",
  },
] as const;
