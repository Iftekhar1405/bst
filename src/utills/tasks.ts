
export const TaskStatus = {
  PENDING: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  ON_HOLD: "ON_HOLD",
  CANCELLED: "CANCELLED",
  BLOCKED: "BLOCKED",
};

export const getStatusColor = (status: string) => {
  const colors: any = {
    PENDING: "bg-yellow-100 text-yellow-800 border-yellow-200",
    IN_PROGRESS: "bg-blue-100 text-blue-800 border-blue-200",
    COMPLETED: "bg-green-100 text-green-800 border-green-200",
    ON_HOLD: "bg-orange-100 text-orange-800 border-orange-200",
    CANCELLED: "bg-red-100 text-red-800 border-red-200",
    BLOCKED: "bg-gray-100 text-gray-800 border-gray-200",
  };
  return colors[status] || "bg-gray-100 text-gray-800 border-gray-200";
};

export const formatTaskType = (type: string) => type?.replace(/_/g, " ");

export const TaskPriority = {
  HIGH: '1',
  MEDIUM: '2',
  LOW: '3',
};
