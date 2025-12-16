import map from "lodash/map";
import type {
  AriaRole,
  KeyboardEventHandler,
  MouseEvent,
  MouseEventHandler,
} from "react";

export const ProjectTypes = {
  School: "school",
  Company: "company",
  Coaching: "coaching",
  Event: "event",
  Other: "other",
} as const;

export type ProjectTypes = (typeof ProjectTypes)[keyof typeof ProjectTypes];

export const ProjectStatus = {
  Active: "active",
  Inactive: "inactive",
} as const;

export type ProjectStatus = (typeof ProjectStatus)[keyof typeof ProjectStatus];

export const ProjectStage = {
  Initialized: 'initialized',
  InProcess: 'inProcess',
  Completed: 'completed',
  OnHold: 'onHold',
  Cancelled: 'cancelled'
} as const
export type ProjectStage = typeof ProjectStage[keyof typeof ProjectStage];

export const AccountType = {
  BST: "bst",
  VENDOR: "vendor",
  CLIENT: "client",
  MU: "mu",
};

export const AccountRoles = {
  BST_ADMIN: 'bst-admin',
  BST_STAFF: 'bst-staff',
  BST_ACCOUNTS: 'bst-accounts',
  BST_VERIFIER: 'bst-verifier',
  BST_PHOTOGRAPHER: 'bst-photographer',
  BST_DESIGNER: 'bst-designer',
  BST_CREDIT_MANAGER: 'bst-credit-manager',
  BST_COMPLAINT_MANAGER: 'bst-complaint-manager',
  BST_DISPATCH_MANAGER: 'bst-dispatch-manager',
  BST_DISPATCHER: 'bst-dispatcher',
  BST_INVENTORY_MANAGER: 'bst-invetory-manager',
  BST_OPS_MANAGER: 'bst-ops-manager',
  BST_SALESPERSON: 'bst-sales-person',


  MU_STAFF: "mu-staff",
  MU_ADMIN: "mu-admin",

  VENDOR_OWNER: "vendor-owner",
  VENDOR_STAFF: "vendor-staff",
  VENDOR_SALESPERSON: 'vendor-salesperson',
  VENDOR_ACCOUNTS: 'vendor-accounts',
  VENDOR_CREDIT_MANAGER: 'vendor-credit-manager',

  CLIENT_OWNER: "client-owner",
};

export enum BstRoles {
  ADMIN = 'bst-admin',
  STAFF = 'bst-staff',
  ACCOUNTS = 'bst-accounts',
  VERIFIER = 'bst-verifier',
  PHOTOGRAPHER = 'bst-photographer',
  DESIGNER = 'bst-designer',
  CREDIT_MANAGER = 'bst-credit-manager',
  COMPLAINT_MANAGER = 'bst-complaint-manager',
  DISPATCH_MANAGER = 'bst-dispatch-manager',
  DISPATCHER = 'bst-dispatcher',
  INVENTORY_MANAGER = 'bst-invetory',
  BST_OPS_MANAGER = 'bst-ops-manager',
  BST_SALESPERSON = 'bst-sales-person',
}

export enum VendorRoles {
  STAFF = "vendor-staff",
  SALESPERSON = 'vendor-salesperson',
  CREDIT_MANAGER = 'vendor-credit-manager',
  ACCOUNTS = 'vendor-accounts',
  ADMIN = "vendor-owner",
}

export const ItemCategory = {
  "Category A": "categoryA",
  "Category B": "categoryB",
};
export const ITEM_CATEGORIES = map(ItemCategory, (value, key) => {
  return { value: value, label: key };
});

export interface FieldType {
  type: string;
  fields: {
    name: string;
    type: string;
    default?: boolean;
    required?: boolean;
  }[];
}

interface FieldConfigurations {
  [key: string]: FieldType[];
}

export const FieldTypes = {
  school: {
    Student: "student",
    Staff: "staff",
  },
};

export const FieldType = {
  Select: 'select',
  Input: 'input',
  Photo: 'photo',
  Boolean: 'boolean'
}

export const FIELD_CONFIGURATIONS: FieldConfigurations = {
  school: [
    {
      type: FieldTypes.school.Student,
      fields: [
        { name: "name", type: FieldType.Input, default: true, required: true },
        { name: "fatherName", type: FieldType.Input },
        { name: "motherPhone", type: FieldType.Input },
        { name: "fatherPhone", type: FieldType.Input },
        { name: "motherName", type: FieldType.Input },
        { name: "guardianName", type: FieldType.Input },
        { name: "rollNo", type: FieldType.Input, required: true },
        { name: "group", type: FieldType.Select, required: true },
        { name: "email", type: FieldType.Input },
        { name: "phone", type: FieldType.Input },
        { name: "address", type: FieldType.Input },
        { name: "class", type: FieldType.Select },
        { name: "section", type: FieldType.Select },
        { name: "status", type: FieldType.Boolean },
        { name: "dob", type: FieldType.Input },
        { name: "stopName", type: FieldType.Input },

        // adding father name and mother name for father photo and mother photo
        { name: "photoKey", type: FieldType.Input },
        { name: "fatherPhotoDetails", type: FieldType.Photo },
        { name: "motherPhotoDetails", type: FieldType.Photo },
        { name: "guardianPhotoDetails", type: FieldType.Photo },
        { name: "sign", type: FieldType.Photo },

      ],
    },
    {
      type: FieldTypes.school.Staff,
      fields: [
        { name: "name", type: FieldType.Input, default: true, required: true },
        { name: "staffId", type: FieldType.Input, required: true },
        { name: "group", type: FieldType.Select, required: true },
        { name: "email", type: FieldType.Input },
        { name: "phone", type: FieldType.Input },
        { name: "address", type: FieldType.Input },
        { name: "department", type: FieldType.Select },
        { name: "position", type: FieldType.Select },
        { name: "status", type: FieldType.Boolean },
        { name: "class", type: FieldType.Select },
        { name: "photoKey", type: FieldType.Input },
        { name: "sign", type: FieldType.Photo },

      ],
    },
  ],
  // company: [
  //     {
  //         type: 'employee',
  //         fields: [
  //             { name: 'employeeId', type: 'input' },
  //             { name: 'name', type: 'input' },
  //             { name: 'department', type: 'select' },
  //             { name: 'email', type: 'input' },
  //             { name: 'phone', type: 'input' },
  //             { name: 'position', type: 'select' },
  //             { name: 'group', type: 'select' }
  //         ],
  //     },
  //     {
  //         type: 'client',
  //         fields: [
  //             { name: 'clientId', type: 'input' },
  //             { name: 'name', type: 'input' },
  //             { name: 'company', type: 'input' },
  //             { name: 'email', type: 'input' },
  //             { name: 'phone', type: 'input' },
  //             { name: 'status', type: 'boolean' },
  //             { name: 'group', type: 'select' }
  //         ],
  //     }
  // ]
};


export const PhotoTypes = {
  Student: 'student',
  Father: 'father',
  Mother: 'mother',
  Guardian: 'guardian',
  Sign: 'sign',
  Staff: 'staff'
}

export const PhotoTypesOptions = map(PhotoTypes, (value, key) => {
  return { value: value, label: key };
});


export const KIT_TYPE = {
  Student: "student",
  Staff: "staff",
};

interface AccessibleOnClickProps {
  role: AriaRole;
  tabIndex: number;
  onKeyDown: KeyboardEventHandler<HTMLElement>;
  onClick?: MouseEventHandler<HTMLElement>;
}

// Ref: https://dev.to/receter/easy-accessible-click-handlers-4jkb
export function accessibleOnClick(
  handler?: MouseEventHandler<HTMLElement>,
  tabIndex?: number
): AccessibleOnClickProps {
  return {
    role: "button",
    tabIndex: tabIndex ?? 0,
    onKeyDown: (event) => {
      // e.keyCode is deprecated so we are using e.key
      if (event.key === "Enter") {
        handler?.(event as unknown as MouseEvent<HTMLElement>);
      }
    },
    onClick: handler,
  };
}

export const CATEGORY_A_DISCOUNT_MULTIPLIER = 3;

export enum OrderType {
  CARD = "CARD",
  LANYARD = "LANYARD",
  KEYCHAIN = "KEYCHAIN",
  RAW_MATERIAL = "RAW_MATERIAL",
  OTHER = "OTHER",
}

export const CertificatePreviewType = {
  projectPreview: "projectPreview",
  singlePreview: "singlePreview"
} as const;
export type CertificatePreviewType =
  | (typeof CertificatePreviewType)[keyof typeof CertificatePreviewType]
  | string;


export const DeliveryModes = {
  Bus: 'bus',
  Courier: 'courier',
  Other: 'other'
} as const
export type DeliveryModes = typeof DeliveryModes[keyof typeof DeliveryModes]

export const PerformaFor = {
  Client: 'client',
  Vendor: 'vendor'
} as const

export type PerformaFor = typeof PerformaFor[keyof typeof PerformaFor]

export const VENDOR_ITEMS_DEFAULT_MRP_MULTIPLIER = 3