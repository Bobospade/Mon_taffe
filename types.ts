
export enum ContentType {
  PHOTO = 'PHOTO',
  VIDEO = 'VIDEO',
}

export interface ContentPost {
  id: number;
  type: ContentType;
  thumbnailUrl: string;
  isFree?: boolean;
  caption: string;
  price?: number; // Price for individual purchase
}
