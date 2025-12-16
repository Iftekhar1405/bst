import { AccountRoles, AccountType } from ".";

export const Permissions = {
  //mu
  mu: [AccountType.BST],
  mu_po: [AccountType.MU],
  po_index: [AccountType.BST, AccountType.MU, AccountType.VENDOR],
  mu_staff: [AccountType.MU, AccountType.BST],
  task: [AccountType.MU],
  filtered_task: [AccountType.BST, AccountType.MU],
  sales_report: [AccountType.BST],

  //vendor
  list_vendors: [AccountType.BST],
  add_vendor: [AccountType.BST],
  vendor_details: [AccountType.BST],
  vendor_items: [AccountType.BST, AccountType.VENDOR],
  vendor_staff: [AccountType.BST, AccountType.VENDOR],
  vendor_sales_report: [AccountType.VENDOR],

  //items
  list_items: [AccountType.BST],
  add_item: [AccountType.BST],

  //clients
  list_clients: [AccountType.BST, AccountType.VENDOR],
  add_client: [AccountType.BST, AccountType.VENDOR],
  client_details: [AccountType.BST, AccountType.VENDOR],
  client_projects: [AccountType.CLIENT],

  //projects
  list_projects: [AccountType.VENDOR, AccountType.BST],
  add_project: [AccountType.VENDOR],
  project_details: [AccountType.VENDOR, AccountType.CLIENT, AccountType.BST],
  project_files: [AccountType.VENDOR, AccountType.CLIENT, AccountType.BST],

  //accounts
  account: [AccountType.BST],

  //transactions
  transactions: [AccountType.VENDOR, AccountType.CLIENT, AccountType.BST],
  approve_credit_limit: [AccountType.BST, AccountType.VENDOR],
  approve_transaction: [AccountType.BST, AccountType.VENDOR],

  //KYC
  kyc: [AccountType.VENDOR],
  kyc_all: [AccountType.BST],

  //bst-staff
  bst_add_staff: [AccountType.BST],
  show_project_task: [AccountType.BST, AccountType.VENDOR],

  //bst-dispatcher
  bst_dispatch_report: [AccountType.BST]

};

export const RolesAllowed = {
  mu: [AccountRoles.MU_ADMIN, AccountRoles.BST_ADMIN],
  mu_staff: [AccountRoles.MU_ADMIN],
  mu_po: [AccountRoles.MU_ADMIN],
  po_index: [AccountRoles.MU_ADMIN],
  tasks: [AccountRoles.MU_STAFF, AccountRoles.MU_ADMIN],
  vendor_staff: [AccountRoles.VENDOR_OWNER],
  transactions: [AccountRoles.VENDOR_OWNER, AccountRoles.CLIENT_OWNER, AccountRoles.BST_DISPATCHER],
  bst_add_staff: [AccountRoles.BST_ADMIN],
  bst_assigned_task: [AccountRoles.BST_STAFF, AccountRoles.BST_ACCOUNTS, AccountRoles.BST_DESIGNER, AccountRoles.BST_PHOTOGRAPHER, AccountRoles.BST_VERIFIER],
  approve_credit_limit: [AccountRoles.BST_CREDIT_MANAGER, AccountRoles.VENDOR_CREDIT_MANAGER],
  approve_transaction: [AccountRoles.BST_ACCOUNTS, AccountRoles.VENDOR_ACCOUNTS],
  bst_items: [AccountRoles.BST_INVENTORY_MANAGER],
  show_project_task: [AccountRoles.BST_ADMIN, AccountRoles.VENDOR_OWNER],
  show_project_files: [AccountRoles.BST_ADMIN, AccountRoles.BST_STAFF, AccountRoles.VENDOR_OWNER, AccountRoles.VENDOR_STAFF, AccountRoles.CLIENT_OWNER, AccountRoles.BST_DESIGNER],
  sales_report: [AccountRoles.BST_ADMIN],
  vendor_sales_report: [AccountRoles.VENDOR_OWNER],
  bst_dispatch_report: [AccountRoles.BST_DISPATCHER],
};
