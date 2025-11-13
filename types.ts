
export interface Wallpaper {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  tags: string[];
  uploader: {
    name: string;
    avatarUrl: string;
  };
  resolution: string;
  views: number;
  downloads: number;
  uploadedAt: string;
}
