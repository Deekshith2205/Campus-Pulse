export const MOCK_USER = {
  id: "user-123",
  name: "Jane Doe",
  email: "jane@university.edu",
  avatar: "https://i.pravatar.cc/150?u=jane",
};

export const MOCK_STATS = {
  STUDENT: { total: 12, pending: 3, resolved: 8 },
  STAFF: { assigned: 24, inProgress: 8, completed: 15 },
  ADMIN: { total: 1250, critical: 15, users: 4800, departments: 12 }
};

export const MOCK_COMPLAINTS = [
  { id: "CMP-2026-001", complaintNumber: "CMP-2026-001", title: "Leaking pipe in Science Lab", status: "PENDING", priority: "MEDIUM", category: "Infrastructure", department: "Facilities", location: "Science Bldg, Room 402", createdAt: "2026-06-18T10:00:00Z" },
  { id: "CMP-2026-002", complaintNumber: "CMP-2026-002", title: "Wi-Fi down in Main Library", status: "IN_PROGRESS", priority: "HIGH", category: "Network", department: "IT Services", location: "Main Library, 2nd Floor", createdAt: "2026-06-19T08:30:00Z" },
  { id: "CMP-2026-003", complaintNumber: "CMP-2026-003", title: "Broken projector in Hall B", status: "RESOLVED", priority: "LOW", category: "Electrical", department: "IT Services", location: "Lecture Hall B", createdAt: "2026-06-15T14:20:00Z" },
  { id: "CMP-2026-004", complaintNumber: "CMP-2026-004", title: "Dorm heater not working", status: "CRITICAL", priority: "CRITICAL", category: "Hostel", department: "Housing", location: "North Dorm, Room 112", createdAt: "2026-06-19T11:00:00Z" },
  { id: "CMP-2026-005", complaintNumber: "CMP-2026-005", title: "Library door access card failure", status: "PENDING", priority: "HIGH", category: "Security", department: "Campus Security", location: "Main Library Entrance", createdAt: "2026-06-19T09:15:00Z" },
];

export const MOCK_DEPARTMENTS = [
  { id: "dept-1", name: "IT Services", activeIssues: 45, resolvedIssues: 320 },
  { id: "dept-2", name: "Facilities", activeIssues: 28, resolvedIssues: 150 },
  { id: "dept-3", name: "Housing", activeIssues: 12, resolvedIssues: 85 },
  { id: "dept-4", name: "Campus Security", activeIssues: 5, resolvedIssues: 42 },
];

export const MOCK_AUDIT_LOGS = [
  { id: "log-1", timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), user: "Admin Smith", role: "ADMIN", action: "Assigned Ticket", entity: "CMP-2026-002" },
  { id: "log-2", timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(), user: "Staff Member", role: "STAFF", action: "Updated Status", entity: "CMP-2026-003" },
  { id: "log-3", timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), user: "Jane Doe", role: "STUDENT", action: "Created Complaint", entity: "CMP-2026-004" },
];
