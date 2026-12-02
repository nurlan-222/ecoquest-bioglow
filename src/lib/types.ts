export type Role = "student" | "admin";

export type Profile = {
  id: string;
  full_name: string;
  school: string;
  grade: string;
  role: Role;
  coins: number;
  created_at: string;
};

export type TaskIcon =
  | "birdhouse"
  | "tree"
  | "recycle"
  | "flower"
  | "broom";

export type Task = {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  steps: string[];
  tip: string | null;
  coins: number;
  difficulty: "Оңай" | "Орташа" | "Қиын";
  icon: TaskIcon;
  sort_order: number;
  active: boolean;
  created_at: string;
};

export type SubmissionStatus = "pending" | "approved" | "rejected";

export type Submission = {
  id: string;
  user_id: string;
  task_id: string;
  photo_path: string;
  note: string | null;
  status: SubmissionStatus;
  admin_comment: string | null;
  coins_awarded: number;
  created_at: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
};

export type SubmissionWithRelations = Submission & {
  profiles: Pick<Profile, "id" | "full_name" | "school" | "grade"> | null;
  tasks: Pick<Task, "id" | "title" | "slug" | "coins" | "icon"> | null;
};

export type SubmissionWithTask = Submission & {
  tasks: Pick<Task, "id" | "title" | "slug" | "coins" | "icon"> | null;
};

export type ClassRow = {
  school: string;
  grade: string;
  students: number;
  total_coins: number;
  top_coins: number;
};

export type ActionResult = {
  error?: string;
  success?: string;
};

export type LeaderboardStudent = Pick<
  Profile,
  "id" | "full_name" | "school" | "grade" | "coins"
> & { approved_count: number };
