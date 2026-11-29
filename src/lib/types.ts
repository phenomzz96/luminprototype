export interface BaseRow {
  id: string;
  display_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Feature extends BaseRow {
  title: string;
  description: string;
  icon: string | null;
  image_url: string | null;
  image_path: string | null;
}

export type GalleryCategory =
  | 'poster'
  | 'photo'
  | 'prototype'
  | 'sketch'
  | 'diagram'
  | 'mindmap'
  | 'other';

export interface GalleryItem extends BaseRow {
  title: string;
  description: string;
  category: GalleryCategory;
  image_url: string;
  image_path: string | null;
}

export interface DevelopmentStage extends BaseRow {
  title: string;
  stage_label: string;
  description: string;
  image_url: string | null;
  image_path: string | null;
}

export type VideoSource = 'youtube' | 'upload';

export interface Video extends BaseRow {
  title: string;
  description: string;
  source_type: VideoSource;
  youtube_url: string | null;
  youtube_id: string | null;
  video_url: string | null;
  video_path: string | null;
}

export interface TeamMember extends BaseRow {
  full_name: string;
  role: string;
  responsibilities: string;
  bio: string;
  photo_url: string | null;
  photo_path: string | null;
  email: string | null;
  facebook_url: string | null;
  linkedin_url: string | null;
  github_url: string | null;
}

export type CollectionTable =
  | 'product_features'
  | 'gallery_items'
  | 'development_stages'
  | 'videos'
  | 'team_members';

export type KeyValueTable = 'site_content' | 'website_settings';

export type KeyValueMap = Record<string, string>;

export interface SiteData {
  content: KeyValueMap;
  settings: KeyValueMap;
  features: Feature[];
  gallery: GalleryItem[];
  stages: DevelopmentStage[];
  videos: Video[];
  team: TeamMember[];
}
