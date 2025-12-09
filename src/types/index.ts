/**
 * MT接続設定の型定義
 */
export interface MTConnection {
  id: string;
  name: string;
  endpoint: string;
  username: string;
  password: string;
}

/**
 * 認証トークン情報
 */
export interface AuthToken {
  accessToken: string;
  sessionId: string;
  expiresAt: number;
}

/**
 * MT サイト情報
 */
export interface MTSite {
  id: number;
  name: string;
  url: string;
  description?: string;
}

/**
 * MT 記事情報
 */
export interface MTEntry {
  id: number;
  title: string;
  body: string;
  more?: string;
  status: string;
  date: string;
  modifiedDate?: string;
  author?: {
    id: number;
    displayName: string;
  };
  categories?: Array<{
    id: number;
    label: string;
  }>;
  tags?: string[];
  customFields?: Record<string, unknown>;
}

/**
 * MT ウェブページ情報
 */
export interface MTPage {
  id: number;
  title: string;
  body: string;
  more?: string;
  status: string;
  folder?: {
    id: number;
    label: string;
  };
  date: string;
  modifiedDate?: string;
}

/**
 * MT コンテンツデータ情報
 */
export interface MTContentData {
  id: number;
  label: string;
  status: string;
  data: Record<string, unknown>;
  contentType: {
    id: number;
    name: string;
  };
  date: string;
  modifiedDate?: string;
}

/**
 * コンテンツタイプ情報
 */
export interface MTContentType {
  id: number;
  name: string;
  description?: string;
  fields: MTContentField[];
}

/**
 * コンテンツフィールド情報
 */
export interface MTContentField {
  id: string;
  label: string;
  type: string;
  required: boolean;
}

/**
 * バックアップアイテム
 */
export interface BackupItem {
  type: 'entry' | 'page' | 'content_data';
  id: number;
  siteId: number;
  title: string;
  beforeHtml: string;
  fieldName: string;
}

/**
 * バックアップセッション
 */
export interface BackupSession {
  sessionId: string;
  connectionId: string;
  createdAt: string;
  items: BackupItem[];
  status: 'created' | 'transformed' | 'applied' | 'restored';
}

/**
 * 変換後のアイテム
 */
export interface TransformedItem extends BackupItem {
  afterHtml: string;
}

/**
 * 差分レポート
 */
export interface DiffReport {
  sessionId: string;
  generatedAt: string;
  items: Array<{
    type: string;
    id: number;
    title: string;
    fieldName: string;
    beforeHtml: string;
    afterHtml: string;
    hasChanges: boolean;
  }>;
  summary: {
    total: number;
    changed: number;
    unchanged: number;
  };
}
