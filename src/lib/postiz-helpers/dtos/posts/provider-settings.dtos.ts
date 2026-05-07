/**
 * Post Provider Settings DTOs
 */

export interface DiscordDto {
  webhookUrl?: string;
  serverId?: string;
  channelId?: string;
  mentionRole?: string;
  [key: string]: any;
}

export interface DevToSettingsDto {
  apiKey?: string;
  publicationId?: string;
  [key: string]: any;
}

export interface LinkedinDto {
  accessToken?: string;
  personId?: string;
  organizationId?: string;
  [key: string]: any;
}

export interface FacebookDto {
  accessToken?: string;
  pageId?: string;
  pageAccessToken?: string;
  [key: string]: any;
}

export interface InstagramDto {
  accessToken?: string;
  businessAccountId?: string;
  [key: string]: any;
}

export interface HashnodeSettingsDto {
  apiKey?: string;
  publicationId?: string;
  [key: string]: any;
}

export interface YoutubeSettingsDto {
  accessToken?: string;
  channelId?: string;
  [key: string]: any;
}

export interface LemmySettingsDto {
  instanceUrl?: string;
  username?: string;
  password?: string;
  [key: string]: any;
}

export interface GmbSettingsDto {
  accessToken?: string;
  businessId?: string;
  accountId?: string;
  [key: string]: any;
}

export interface DribbbleDto {
  accessToken?: string;
  userId?: string;
  [key: string]: any;
}

export interface TwitterDto {
  accessToken?: string;
  accessTokenSecret?: string;
  userId?: string;
  screenName?: string;
  [key: string]: any;
}

export interface TiktokDto {
  accessToken?: string;
  userId?: string;
  [key: string]: any;
}

export interface RedditDto {
  accessToken?: string;
  username?: string;
  subreddit?: string;
  [key: string]: any;
}

export interface PinterestDto {
  accessToken?: string;
  businessAccountId?: string;
  [key: string]: any;
}

export interface SnapshotDto {
  [key: string]: any;
}

export interface MastodonDto {
  instanceUrl?: string;
  accessToken?: string;
  [key: string]: any;
}

export interface ThreadsDto {
  accessToken?: string;
  userId?: string;
  [key: string]: any;
}

export interface BlueskyDto {
  handle?: string;
  appPassword?: string;
  [key: string]: any;
}
