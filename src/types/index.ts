export interface PromiseCardData {
  id: string;
  icon: string;
  title: string;
  promise: string;
  subtitle: string;
}

export interface FloatingBadge {
  id: string;
  text: string;
  position: string;
  delay: number;
}

export type ForgivenessStatus = 'pending' | 'forgiven' | 'needs_time';

export interface ApologyContent {
  recipient: {
    name: string;
    nickname: string;
  };
  sender: {
    nickname: string;
  };
  intro: {
    subtitle: string;
    heading: string;
    subheading: string;
    cta: string;
  };
  apology: {
    heading: string;
    paragraphs: string[];
    badges: FloatingBadge[];
  };
  letter: {
    heading: string;
    salutation: string;
    body: string[];
    signoff: string;
    signature: string;
    cta: string;
  };
  promises: PromiseCardData[];
  interactive: {
    heading: string;
    question: string;
    acceptBtn: string;
    declineBtn: string;
    acceptedMessage: {
      headline: string;
      body: string;
      hug: string;
    };
    needsTimeMessage: {
      headline: string;
      body: string;
      reassurance: string;
    };
  };
  final: {
    heading: string;
    paragraphs: string[];
    cta: string;
    confirmationText: string;
  };
}
