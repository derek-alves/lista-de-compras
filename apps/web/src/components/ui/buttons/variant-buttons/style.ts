export const buttonBaseStyles =
  'inline-flex items-center justify-center px-5 py-2.5 rounded-lg font-sans font-bold cursor-pointer transition-all duration-150 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2';

export const buttonVariants = {
  primary: 'bg-accent text-paper hover:brightness-110 shadow-sm',
  light: 'bg-paper text-accent hover:brightness-110 shadow-sm',
  clearLink:
    'p-0 border-none bg-transparent text-paper underline-offset-4 underline hover:brightness-110',
  dangerOutline:
    'bg-transparent border-2 border-accent text-accent hover:brightness-110 ',
};

export type ButtonVariant = keyof typeof buttonVariants;
