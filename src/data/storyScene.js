import * as images from "../assets";

export const DEBUG_CLICK_AREA = false;

export const storyScenes = {
  start: {
    image: images.page1,
    options: [{ label: "Mulai Petualangan", next: "pilihanBudi" }],
  },

  pilihanBudi: {
    image: images.page2,
    interactive: true,
    options: [
      {
        next: "calm_start",
        area: { top: "83%", left: "25%", width: "52%", height: "3%" },
      },
      {
        next: "fast_start",
        area: { top: "87%", left: "25%", width: "52%", height: "3%" },
      },
      {
        next: "skip_school",
        area: { top: "91%", left: "25%", width: "52%", height: "3%" },
      },
      {
        next: "dream_mode",
        area: { top: "95%", left: "25%", width: "52%", height: "3%" },
      },
    ],
  },

  calm_start: {
    image: images.page3,
    interactive: true,
    options: [
      {
        next: "calm_disaster",
        area: { top: "94.3%", left: "81%", width: "15.5%", height: "4%" },
      },
    ],
  },

  calm_disaster: {
    image: images.page4,
    interactive: true,

    options: [
      {
        area: { top: "63.5%", left: "70%", width: "26%", height: "33%" },
        next: "end",
      },
    ],
  },

  fast_start: {
    image: images.page5,
    interactive: true,

    options: [
      {
        area: { top: "94.3%", left: "81%", width: "15.5%", height: "4%" },
        next: "forget_exam",
      },
    ],
  },

  forget_exam: {
    image: images.page6,
    interactive: true,

    options: [
      {
        area: { top: "88.5%", left: "33%", width: "60%", height: "4%" },
        next: "ignore_exam",
      },
      {
        area: { top: "93%", left: "33%", width: "60%", height: "4%" },
        next: "take_exam",
      },
    ],
  },

  ignore_exam: {
    image: images.page9,
    interactive: true,

    options: [
      {
        area: { top: "71%", left: "21%", width: "73.4%", height: "18%" },
        next: "end",
      },
    ],
  },

  take_exam: {
    image: images.page13,
    interactive: true,

    options: [
      {
        area: { top: "85.5%", left: "11%", width: "70%", height: "6%" },
        next: "pay_becak",
      },
      {
        area: { top: "92.5%", left: "11%", width: "70%", height: "4%" },
        next: "decline_becak",
      },
    ],
  },

  pay_becak: {
    image: images.page11,
    interactive: true,

    options: [
      {
        area: { top: "94.3%", left: "81%", width: "15.5%", height: "4%" },
        next: "thinking",
      },
    ],
  },

  decline_becak: {
    image: images.page12,
    interactive: true,

    options: [
      {
        area: { top: "81%", left: "6%", width: "90.5%", height: "17%" },
        next: "end",
      },
    ],
  },

  thinking: {
    image: images.page8,
    interactive: true,

    options: [
      {
        area: { top: "89.7%", left: "25%", width: "70%", height: "9%" },
        next: "final_step",
      },
    ],
  },

  final_step: {
    image: images.page14,
    interactive: true,

    options: [
      {
        area: { top: "94.3%", left: "81%", width: "15.5%", height: "4%" },
        next: "happy_ending",
      },
    ],
  },

  happy_ending: {
    image: images.page15,
    interactive: true,

    options: [
      {
        area: { top: "81.7%", left: "14%", width: "82%", height: "13%" },
        next: "end",
      },
    ],
  },

  skip_school: {
    image: images.page7,
    interactive: true,

    options: [
      {
        area: { top: "81.7%", left: "8%", width: "85%", height: "13%" },
        next: "end",
      },
    ],
  },

  dream_mode: {
    image: images.page10,
    interactive: true,

    options: [
      {
        area: { top: "75%", left: "22%", width: "72%", height: "10%" },
        next: "end",
      },
    ],
  },

  end: {
    image: images.page16,
    options: [],
  },
};
