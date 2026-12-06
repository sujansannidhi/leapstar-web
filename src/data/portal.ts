/**
 * Fixed lists the student dashboard reads.
 */

/** What a student can say they are interested in. TODO(content): confirm this list with Kieran. */
export const interestOptions = [
  "Entrepreneurship",
  "Investing & finance",
  "AI & technology",
  "Medicine & health",
  "Space & science",
  "Public service",
  "Law",
  "Real estate",
  "Public speaking",
  "Leadership",
] as const;

/**
 * Ways a student can help out. A student raises a hand; the team follows up.
 * TODO(content): the real volunteer roles, and whether volunteer hours are certified.
 */
export const volunteerRoles = [
  { id: "greeter", name: "Welcome table", line: "Check students in and hand out name tags before a session." },
  { id: "setup", name: "Room setup", line: "Arrive 30 minutes early to set chairs, the screen and water." },
  { id: "questions", name: "Question runner", line: "Collect written questions and carry the microphone during Q&A." },
  { id: "notes", name: "Session notes", line: "Write up the three things students should remember from the talk." },
  { id: "buddy", name: "New-student buddy", line: "Sit with a first-time student and introduce them to others." },
] as const;

/**
 * Stand-ins for the other students in the room, shown only while a student's
 * dashboard is running on sample data. Real names come from attendance records.
 */
export const sampleClassmates = ["Sample student A", "Sample student B", "Sample student C", "Sample student D", "Sample student E", "Sample student F"];

/** Sessions the dashboard pre-fills so it can be reviewed before attendance is recorded. */
export const sampleAttendedIds = ["idea-to-business-2026-12-05", "carlos-vaz-2026-11-21", "business-entrepreneurship-andy-kumar"];

/** After this many sessions a student is flagged for a reward (admin view only, behind flags.loyalty). */
export const REWARD_AFTER = 5;

/**
 * What students must read before they are given a speaker's contact details.
 * TODO(content): the real professionalism guide from Kieran. These three lines are placeholders.
 */
export const professionalismGuide = [
  "TODO(content): how to write a first message to a speaker.",
  "TODO(content): what to ask for, and what not to ask for.",
  "TODO(content): copying a parent or guardian on every message.",
];

/** Banner choices for a student's profile. A student can also upload their own image. */
export const bannerPresets = [
  { id: "navy", name: "Navy", css: "#102d4d" },
  { id: "blue", name: "Leapstar blue", css: "#1c78cc" },
  { id: "star", name: "Star blue", css: "#3d71ad" },
  { id: "teal", name: "Teal", css: "#0b6f7c" },
  { id: "sky", name: "Sky", css: "#d3e1f1" },
] as const;

export interface DirectoryStudent {
  id: string;
  name: string;
  grade: string;
  school: string;
  bio: string;
  interests: string[];
  attended: string[];
  banner: string;
}

/**
 * SAMPLE students so the Students directory can be reviewed. None of these are real people.
 * BACKEND-LATER: the directory lists real students who switched on "Show me in the Students directory".
 */
export const sampleStudents: DirectoryStudent[] = [
  { id: "s1", name: "Sample Student A", grade: "11", school: "Sample High School", bio: "Sample bio. Building a small online store and learning how pricing works.", interests: ["Entrepreneurship", "Investing & finance"], attended: ["idea-to-business-2026-12-05", "carlos-vaz-2026-11-21"], banner: "blue" },
  { id: "s2", name: "Sample Student B", grade: "10", school: "Sample High School", bio: "Sample bio. Interested in how AI tools are built.", interests: ["AI & technology", "Space & science"], attended: ["idea-to-business-2026-12-05"], banner: "teal" },
  { id: "s3", name: "Sample Student C", grade: "12", school: "Sample Academy", bio: "Sample bio. Wants to study medicine.", interests: ["Medicine & health", "Leadership"], attended: ["carlos-vaz-2026-11-21", "business-entrepreneurship-andy-kumar"], banner: "star" },
  { id: "s4", name: "Sample Student D", grade: "9", school: "Sample Academy", bio: "Sample bio. On the debate team.", interests: ["Public speaking", "Law"], attended: ["business-entrepreneurship-andy-kumar"], banner: "navy" },
  { id: "s5", name: "Sample Student E", grade: "College", school: "Sample University", bio: "Sample bio. Studying finance and mentoring younger students.", interests: ["Investing & finance", "Real estate"], attended: ["idea-to-business-2026-12-05", "business-entrepreneurship-andy-kumar"], banner: "sky" },
  { id: "s6", name: "Sample Student F", grade: "11", school: "Sample High School", bio: "Sample bio. Volunteers at the welcome table.", interests: ["Public service", "Leadership"], attended: ["carlos-vaz-2026-11-21"], banner: "blue" },
];
