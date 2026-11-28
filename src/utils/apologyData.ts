import { ApologyContent, PromiseCardData } from '../types';

export const APOLOGY_DATA: ApologyContent = {
  recipient: {
    name: 'Nisha',
    nickname: 'Pookie',
  },
  sender: {
    nickname: 'Bandar',
  },
  intro: {
    subtitle: 'A little something made with love...',
    heading: 'Hey, my Pookie...',
    subheading: "Someone's little Bandar has something to say.",
    cta: 'Open your little surprise ♡',
  },
  apology: {
    heading: 'Your Bandar is Sorry...',
    paragraphs: [
      'Okay, my Pookie...',
      "I know I've been busy with work lately, and because of that, I haven't been able to talk to you properly or give you the time you deserve.",
      'I know that made you upset, and honestly, I feel really bad about it.',
      'You never deserved to feel ignored or less important.',
      "I'm genuinely sorry, Nisha.",
      'I miss our conversations, your little stories, your cute reactions, and all those moments when we talk about absolutely nothing but somehow make everything feel special.',
      'I love you, and I never want my busy days to make you question how much you mean to me.',
    ],
    badges: [
      {
        id: 'badge-1',
        text: 'Your guilty Bandar 🐒',
        position: 'top-left',
        delay: 0.1,
      },
      {
        id: 'badge-2',
        text: "Pookie's certified idiot",
        position: 'top-right',
        delay: 0.2,
      },
      {
        id: 'badge-3',
        text: 'Currently regretting everything',
        position: 'bottom-left',
        delay: 0.3,
      },
      {
        id: 'badge-4',
        text: 'Please forgive this cute fool',
        position: 'bottom-right',
        delay: 0.4,
      },
    ],
  },
  letter: {
    heading: 'A little letter for my favorite girl...',
    salutation: 'Dear Nisha,',
    body: [
      'Sometimes I get so caught up in my responsibilities that I forget to slow down and give the people I love the attention they deserve.',
      "And I'm sorry that you had to feel that way.",
      'I know that a little conversation, a few minutes of my time, or simply being present can mean so much.',
      'You deserve those little moments.',
      'You deserve to feel loved, heard, and appreciated.',
      "I don't want to be someone who only says he loves you. I want to show you that love through my actions, through the time I make for you, and through the little things that make you smile.",
      'I cannot promise that every day will be perfectly free or that work will never get busy.',
      'But I can promise to communicate better, make more intentional time for us, and never take your feelings for granted.',
      'You are not asking for too much by wanting my time.',
      "And I'm sorry for making you feel otherwise.",
    ],
    signoff: 'With all my love,',
    signature: 'Your Bandar ❤️',
    cta: 'Read my little promise ♡',
  },
  promises: [
    {
      id: 'promise-1',
      icon: 'clock',
      title: 'More Little Moments',
      subtitle: 'Intentional quality time',
      promise: "I'll make more intentional time for our conversations, even on my busiest days.",
    },
    {
      id: 'promise-2',
      icon: 'message',
      title: 'Better Communication',
      subtitle: 'Never leaving you wondering',
      promise: "If I'm occupied, I'll try to let you know instead of leaving you wondering.",
    },
    {
      id: 'promise-3',
      icon: 'heart',
      title: 'Your Feelings Matter',
      subtitle: 'Deep listening and validation',
      promise: "I'll listen to you properly and never make you feel silly for wanting my attention.",
    },
    {
      id: 'promise-4',
      icon: 'sparkles',
      title: 'More Love, Less Distance',
      subtitle: 'Special everyday memories',
      promise: 'I want us to keep creating those tiny moments that make our relationship special.',
    },
  ],
  interactive: {
    heading: 'Okay, Pookie... one tiny question.',
    question: 'Can your Bandar get a little forgiveness?',
    acceptBtn: 'Okay, my Bandar ♡',
    declineBtn: 'Not yet, you silly monkey',
    acceptedMessage: {
      headline: 'YAYYY! My Pookie still loves her Bandar.',
      body: 'I promise to do better, sweetheart.',
      hug: 'Sending you the biggest virtual hug and a million tiny kisses. ❤️',
    },
    needsTimeMessage: {
      headline: "That's okay, Pookie.",
      body: 'Your Bandar understands.',
      reassurance: "Take all the time you need. I'm still here, loving you and trying to make things better.",
    },
  },
  final: {
    heading: 'One last thing, my favorite girl...',
    paragraphs: [
      'Work may keep me busy sometimes, but I never want you to feel like you have to compete with it for my attention.',
      'You are my Pookie.',
      'You are my favorite notification.',
      'You are the girl I want to tell my little stories to.',
      'And I’m the Bandar who loves you more than he can explain.',
      "I'm sorry, Nisha.",
      'I love you. Always. ❤️',
    ],
    cta: 'Send a little love back ♡',
    confirmationText: "Your love has reached your Bandar's heart.",
  },
};

export function getPromiseById(id: string): PromiseCardData | undefined {
  return APOLOGY_DATA.promises.find((p) => p.id === id);
}

export function formatLoveResponse(status: 'forgiven' | 'needs_time'): string {
  if (status === 'forgiven') {
    return `Hey Bandar ❤️ I saw your little surprise and I forgive you! Just don't forget to give your Pookie time, okay? Sending hugs back!`;
  }
  return `Hey Bandar, I saw the effort you put into this website. It made me smile. I still need a little time, but I appreciate you ❤️`;
}
