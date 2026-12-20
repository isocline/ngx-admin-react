export interface Track {
  name: string;
  artist: string;
  url: string;
  cover: string;
}

export const playlist: Track[] = [
  {
    name: "Don't Wanna Fight",
    artist: 'Alabama Shakes',
    url: 'https://p.scdn.co/mp3-preview/6156cdbca425a894972c02fca9d76c0b70e001af',
    cover: 'assets/images/cover1.jpg',
  },
  {
    name: 'Harder',
    artist: 'Daft Punk',
    url: 'https://p.scdn.co/mp3-preview/92a04c7c0e96bf93a1b1b1cae7dfff1921969a7b',
    cover: 'assets/images/cover2.jpg',
  },
  {
    name: 'Come Together',
    artist: 'Beatles',
    url: 'https://p.scdn.co/mp3-preview/83090a4db6899eaca689ae35f69126dbe65d94c9',
    cover: 'assets/images/cover3.jpg',
  },
];
