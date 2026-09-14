export interface Card {
  id: string;
  name: string;
  photo: string;
  shortVideo?: string[];
  shortVideoThumbnails?: string[];
  description: string;
  link: string;
  tags?: string[];
  github?: string;
}
