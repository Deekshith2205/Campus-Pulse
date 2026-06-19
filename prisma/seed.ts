import "dotenv/config";
import { Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

async function main() {
  console.log("🌱 Starting seed...");

  // ── Departments ─────────────────────────────────────────────────────────────
  console.log("🏢 Seeding departments...");
  const departments = await Promise.all([
    prisma.department.upsert({
      where: { name: "Facilities Management" },
      update: {},
      create: {
        name: "Facilities Management",
        description: "Building maintenance, electrical, plumbing, civil issues",
      },
    }),
    prisma.department.upsert({
      where: { name: "IT Services" },
      update: {},
      create: {
        name: "IT Services",
        description: "Wi-Fi, lab computers, software, network issues",
      },
    }),
    prisma.department.upsert({
      where: { name: "Student Welfare" },
      update: {},
      create: {
        name: "Student Welfare",
        description: "Hostel, canteen, and student well-being",
      },
    }),
  ]);
  console.log(`✅ ${departments.length} departments seeded`);

  // ── Users ──────────────────────────────────────────────────────────────────
  console.log("👥 Seeding users...");

  const adminPassword = await hashPassword("Admin@123");
  const admin = await prisma.user.upsert({
    where: { email: "admin@campuspulse.edu" },
    update: {},
    create: {
      name: "System Administrator",
      email: "admin@campuspulse.edu",
      password: adminPassword,
      role: Role.ADMIN,
    },
  });

  const staffPassword = await hashPassword("Staff@123");
  const staff1 = await prisma.user.upsert({
    where: { email: "staff.facilities@campuspulse.edu" },
    update: {},
    create: {
      name: "Rajesh Kumar",
      email: "staff.facilities@campuspulse.edu",
      password: staffPassword,
      role: Role.STAFF,
    },
  });

  const staff2 = await prisma.user.upsert({
    where: { email: "staff.it@campuspulse.edu" },
    update: {},
    create: {
      name: "Priya Sharma",
      email: "staff.it@campuspulse.edu",
      password: staffPassword,
      role: Role.STAFF,
    },
  });

  const studentPassword = await hashPassword("Student@123");
  const student1 = await prisma.user.upsert({
    where: { email: "student1@campuspulse.edu" },
    update: {},
    create: {
      name: "Arjun Mehta",
      email: "student1@campuspulse.edu",
      password: studentPassword,
      role: Role.STUDENT,
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: "student2@campuspulse.edu" },
    update: {},
    create: {
      name: "Sneha Patel",
      email: "student2@campuspulse.edu",
      password: studentPassword,
      role: Role.STUDENT,
    },
  });

  console.log("✅ Users seeded");

  // ── Sample Complaints ──────────────────────────────────────────────────────
  console.log("📝 Seeding sample complaints...");

  const facilitiesDept = departments.find((d) => d.name === "Facilities Management")!;
  const itDept = departments.find((d) => d.name === "IT Services")!;

  const complaint1 = await prisma.complaint.upsert({
    where: { complaintNumber: "CMP-2026-001" },
    update: {},
    create: {
      complaintNumber: "CMP-2026-001",
      title: "Broken water cooler on 3rd floor of Main Block",
      description:
        "The water cooler near the elevator on the 3rd floor of the Main Block has been non-functional for the past week. Students are facing difficulty getting drinking water during classes. Immediate repair is requested.",
      category: "Infrastructure",
      severity: "MAJOR",
      priority: "HIGH",
      status: "IN_PROGRESS",
      location: "Main Block, 3rd Floor",
      createdById: student1.id,
      assignedToId: staff1.id,
      departmentId: facilitiesDept.id,
      comments: {
        create: [
          {
            content: "Assigned to facilities team. Technician scheduled for tomorrow.",
            userId: admin.id,
          },
        ],
      },
    },
  });

  const complaint2 = await prisma.complaint.upsert({
    where: { complaintNumber: "CMP-2026-002" },
    update: {},
    create: {
      complaintNumber: "CMP-2026-002",
      title: "Wi-Fi not working in Computer Lab B",
      description:
        "The Wi-Fi connectivity in Computer Lab B (IT Department, 2nd floor) has been very poor for the last 3 days. Students are unable to access online resources during practical sessions. The issue affects approximately 30 systems.",
      category: "IT Support",
      severity: "SEVERE",
      priority: "CRITICAL",
      status: "PENDING",
      location: "IT Department, 2nd Floor",
      createdById: student2.id,
      departmentId: itDept.id,
      supports: {
        create: {
          userId: student1.id,
        },
      },
    },
  });

  console.log(`✅ Sample complaints seeded`);

  console.log("\n🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
