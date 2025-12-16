import type { CertificateType, EditorItem } from "./components/editor/schema";
import type { OrderType } from "./utills";

export const SubCertificateType = {
  ID_CARD_56_88: 1,
  ID_CARD_13_19: 2,

  // lanyard
  LANYARD_815_19: 3,
  LANYARD_865_19: 4,
  LANYARD_915_19: 5,
  LANYARD_965_19: 6,

  LANYARD_815_20: 7,
  LANYARD_865_20: 8,
  LANYARD_915_20: 9,
  LANYARD_965_20: 10,

  KEYCHAIN_815_19: 11,
  KEYCHAIN_1000_19: 12,
} as const;
export type SubCertificateType =
  (typeof SubCertificateType)[keyof typeof SubCertificateType];

export const PageLayout = {
  Landscape: 'landscape',
  Portrait: 'portrait'
} as const;
export type PageLayout = typeof PageLayout[keyof typeof PageLayout];

export type CustomAttributeType = {
  label: string;
  description: string;
  key: string;
}

export type ProjectTemplateSchema = {
  _id: string;
  type: CertificateType;
  category: SubCertificateType;
  name: string;
  templatePages: {
    width: string;
    height: string;
    margin: {
      top: string;
      bottom: string;
      left: string;
      right: string;
    };
    orientation: string; // "PORTRAIT" / "LANDSCAPE"
    pageNo: number;
    bgColor: string;
    bgImageUrl: string;
  }[];
  multiplePages: boolean;
  project: string;
  inActiveDate?: Date | null;
  desc: string;
  templateJson: EditorItem[];
  customAttributes: CustomAttributeType[];
  fonts: {
    name: string;
    url: string;
  }[];
  applicableFor?: string | null;
  createdBy: string;
};

export const CertificateThemeFileType = {
  THEME: "theme",
  UPLOAD: "upload",
} as const;
export type CertificateThemeFileType =
  (typeof CertificateThemeFileType)[keyof typeof CertificateThemeFileType];

export const CertificatePreviewType = {
  projectPreview: "projectPreview",
  singlePreview: "singlePreview"
} as const;
export type CertificatePreviewType = "projectPreview" | string;

export type ProjectTemplateThemeSchema = {
  fileName: string;
  type: string;
  size: number;
  url: string;
  fileType: CertificateThemeFileType; // "theme", "upload"
  createdBy: string;
  project: string;
};

export type CertificatePreviewSchema = {
  _id: string;
  projectId: string;
  url: string;
  type: CertificatePreviewType;
  isSample: boolean;
  groups?: string[];
  projectData?: string[];
  kit?: string,
  fileType?: PrintOrderType,
  isCustomFile?: boolean,
  generatedCount?: number,
  category?: SubCertificateType,
  createdAt: string,
  isVerified?: boolean,
  applicableFor?: string
  success: true
  name: string | undefined
};

export type GroupSchema = {
  _id: string;
  name: string;
  projectId: string;
  type: string;
  __v: number;
  createdAt: string;
  updatedAt: string;
  certificate: string;
};
