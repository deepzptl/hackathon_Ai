export const databaseSchema = `
MongoDB database schema

Collections and fields:

vendors (start here when a request spans vendors and devices/inventory)
- _id: ObjectId
- name: string
- contactName: string
- email: string
- phone: string
- address: string
- website: string
- dueAmount: number
- dueDate: date
- organizationId: ObjectId -> organizations._id

organizations
- _id: ObjectId
- name: string
- address: string
- website: string
- locationIds: ObjectId[] -> locations._id

employees
- _id: ObjectId
- employeeCode: string
- firstName: string
- lastName: string
- email: string
- departmentId: ObjectId -> departments._id
- locationId: ObjectId -> locations._id
- organizationId: ObjectId -> organizations._id
- userId: ObjectId -> users._id

departments
- _id: ObjectId
- name: string
- organizationId: ObjectId -> organizations._id
- managerEmployeeId: ObjectId -> employees._id

locations
- _id: ObjectId
- name: string
- address: string
- city: string
- state: string
- country: string
- postalCode: string
- organizationId: ObjectId -> organizations._id

users
- _id: ObjectId
- email: string
- jobTitle: string
- role: string (future: dynamic roles)
- employeeId: ObjectId -> employees._id
- profileId: ObjectId -> profiles._id
- isActive: boolean

profiles
- _id: ObjectId
- userId: ObjectId -> users._id
- phone: string
- avatarUrl: string
- bio: string
- address: string

funding
- _id: ObjectId
- organizationId: ObjectId -> organizations._id
- source: string
- amount: number
- fundedOn: date
- notes: string

inventory
- _id: ObjectId
- name: string
- type: string enum [hardware, software]
- vendorId: ObjectId -> vendors._id
- quantity: number
- unitPrice: number
- purchaseDate: date
- renewalDate: date (mainly software)
- status: string

devices
- _id: ObjectId
- assetTag: string
- type: string (for example laptop, mouse; treat the word "muse" as "mouse")
- brand: string
- model: string
- serialNumber: string
- vendorId: ObjectId -> vendors._id
- inventoryId: ObjectId -> inventory._id
- assignedEmployeeId: ObjectId -> employees._id
- purchaseDate: date
- warrantyEndDate: date
- status: string

Date rules:
- "due in/by N days" means dueDate is between now and N days from now.
- "overdue" means dueDate is before now and dueAmount is greater than 0.
- Use JavaScript Date expressions in Mongo shell queries when relative dates are requested.
`;

export const allowedCollections = [
  "vendors",
  "organizations",
  "employees",
  "departments",
  "locations",
  "users",
  "profiles",
  "funding",
  "inventory",
  "devices",
];
