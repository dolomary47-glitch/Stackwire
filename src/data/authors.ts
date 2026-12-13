export type Author = {
  name: string;
  avatar: string; // relative URL or initials
};

export const authors: Record<string, Author> = {
  // TODO: replace with actual author entries
  stackwire: {
    name: 'Stackwire',
    avatar: '/avatar-stackwire.svg',
  },
};
