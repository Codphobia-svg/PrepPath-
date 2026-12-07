export const AREA_META = [
  {
    id: 'aptitude',
    name: 'Aptitude',
    shortName: 'Aptitude',
    subtitle: 'Quantitative aptitude, logical reasoning, and verbal ability',
    color: '#7C2AE8',
    bgLight: '#F3EBFF',
    weight: 0.16,
    iconName: 'Calculator',
  },
  {
    id: 'dsa',
    name: 'DSA',
    shortName: 'DSA',
    subtitle: 'Data structures, algorithms, and problem-solving',
    color: '#6366F1',
    bgLight: '#EEF2FF',
    weight: 0.24,
    iconName: 'Code2',
  },
  {
    id: 'core',
    name: 'Core Subjects',
    shortName: 'Core CS',
    subtitle: 'DBMS, operating systems, computer networks, and OOP',
    color: '#0EA5E9',
    bgLight: '#E0F2FE',
    weight: 0.18,
    iconName: 'Cpu',
  },
  {
    id: 'communication',
    name: 'Communication',
    shortName: 'Comm.',
    subtitle: 'English, speaking, and professional communication',
    color: '#10B981',
    bgLight: '#D1FAE5',
    weight: 0.12,
    iconName: 'MessageSquare',
  },
  {
    id: 'projects',
    name: 'Projects',
    shortName: 'Projects',
    subtitle: 'Building projects, documenting work, and portfolio',
    color: '#F59E0B',
    bgLight: '#FEF3C7',
    weight: 0.15,
    iconName: 'FolderGit2',
  },
  {
    id: 'mockInterviews',
    name: 'Mock Interviews',
    shortName: 'Interviews',
    subtitle: 'Technical interviews, HR questions, and interview practice',
    color: '#EC4899',
    bgLight: '#FCE7F3',
    weight: 0.15,
    iconName: 'Mic',
  },
];

export const TARGET_ROLES = [
  'Software Development Engineer (SDE)',
  'Full Stack Developer',
  'Frontend Engineer',
  'Backend Engineer',
  'Data Analyst / Data Science',
  'Associate Product / Business Analyst',
];

export const INITIAL_TASKS = [
  // Aptitude
  { id: 'apt-1', area: 'aptitude', title: 'Percentages, Profit & Loss, Ratio & Proportion', level: 'Foundation', difficulty: 'Easy', estMins: 45, completed: true },
  { id: 'apt-2', area: 'aptitude', title: 'Time, Speed, Distance & Time and Work', level: 'Foundation', difficulty: 'Medium', estMins: 60, completed: true },
  { id: 'apt-3', area: 'aptitude', title: 'Permutations, Combinations & Probability', level: 'Intermediate', difficulty: 'Medium', estMins: 60, completed: true },
  { id: 'apt-4', area: 'aptitude', title: 'Logical Reasoning: Syllogisms, Seating & Puzzles', level: 'Intermediate', difficulty: 'Medium', estMins: 50, completed: true },
  { id: 'apt-5', area: 'aptitude', title: 'Data Interpretation & Number Series Speed Drill', level: 'Placement-Ready', difficulty: 'Hard', estMins: 40, completed: false },
  { id: 'apt-6', area: 'aptitude', title: 'Verbal Ability: Reading Comprehension & Grammar', level: 'Placement-Ready', difficulty: 'Easy', estMins: 35, completed: false },

  // DSA
  { id: 'dsa-1', area: 'dsa', title: 'Arrays, Two Pointers & Sliding Window (15 problems)', level: 'Foundation', difficulty: 'Easy', estMins: 90, completed: true },
  { id: 'dsa-2', area: 'dsa', title: 'Strings, Hashing & Frequency Maps (12 problems)', level: 'Foundation', difficulty: 'Easy', estMins: 75, completed: true },
  { id: 'dsa-3', area: 'dsa', title: 'Recursion, Backtracking & Binary Search', level: 'Intermediate', difficulty: 'Medium', estMins: 120, completed: false },
  { id: 'dsa-4', area: 'dsa', title: 'Linked Lists, Stacks & Monotonic Queues', level: 'Intermediate', difficulty: 'Medium', estMins: 90, completed: false },
  { id: 'dsa-5', area: 'dsa', title: 'Trees, BST & Graph Traversals (BFS/DFS)', level: 'Placement-Ready', difficulty: 'Hard', estMins: 150, completed: false },
  { id: 'dsa-6', area: 'dsa', title: 'Dynamic Programming & Greedy Patterns', level: 'Placement-Ready', difficulty: 'Hard', estMins: 150, completed: false },

  // Core Subjects
  { id: 'core-1', area: 'core', title: 'OOP Principles: SOLID, Polymorphism & Design Patterns', level: 'Foundation', difficulty: 'Easy', estMins: 50, completed: true },
  { id: 'core-2', area: 'core', title: 'DBMS: Normalization, ACID, Indexing & SQL Joins', level: 'Foundation', difficulty: 'Medium', estMins: 75, completed: true },
  { id: 'core-3', area: 'core', title: 'Operating Systems: Processes, Threads, Deadlocks & Scheduling', level: 'Intermediate', difficulty: 'Medium', estMins: 80, completed: true },
  { id: 'core-4', area: 'core', title: 'Computer Networks: TCP/IP, HTTP/HTTPS, DNS & OSI Model', level: 'Intermediate', difficulty: 'Medium', estMins: 60, completed: false },
  { id: 'core-5', area: 'core', title: 'System Design Basics: Caching, Load Balancing & REST APIs', level: 'Placement-Ready', difficulty: 'Hard', estMins: 70, completed: false },

  // Communication
  { id: 'comm-1', area: 'communication', title: 'Craft & Rehearse 60-Second Self-Introduction', level: 'Foundation', difficulty: 'Easy', estMins: 30, completed: true },
  { id: 'comm-2', area: 'communication', title: 'STAR Method Framework for Behavioral Answers', level: 'Foundation', difficulty: 'Easy', estMins: 40, completed: true },
  { id: 'comm-3', area: 'communication', title: 'Group Discussion & Crisp Technical Articulation', level: 'Intermediate', difficulty: 'Medium', estMins: 45, completed: false },
  { id: 'comm-4', area: 'communication', title: 'Email Etiquette & Explaining Trade-offs Clearly', level: 'Placement-Ready', difficulty: 'Medium', estMins: 30, completed: false },

  // Projects
  { id: 'proj-1', area: 'projects', title: 'Finalize 2 Flagship Projects with Live Deployed Links', level: 'Foundation', difficulty: 'Medium', estMins: 120, completed: true },
  { id: 'proj-2', area: 'projects', title: 'Write Clean READMEs with Architecture & Screenshots', level: 'Foundation', difficulty: 'Easy', estMins: 45, completed: true },
  { id: 'proj-3', area: 'projects', title: 'Prepare Deep-Dive Technical Q&A for Every Project', level: 'Intermediate', difficulty: 'Medium', estMins: 60, completed: true },
  { id: 'proj-4', area: 'projects', title: 'Align Resume Bullet Points with Measurable Impact', level: 'Placement-Ready', difficulty: 'Medium', estMins: 40, completed: true },
  { id: 'proj-5', area: 'projects', title: 'Add Unit Tests & Performance Benchmarks to Main Repo', level: 'Placement-Ready', difficulty: 'Hard', estMins: 75, completed: false },

  // Mock Interviews
  { id: 'mock-1', area: 'mockInterviews', title: 'Complete 1st Peer/Self Technical Screening Round', level: 'Foundation', difficulty: 'Medium', estMins: 45, completed: true },
  { id: 'mock-2', area: 'mockInterviews', title: 'Practice Live Coding While Thinking Out Loud (2 sessions)', level: 'Intermediate', difficulty: 'Hard', estMins: 90, completed: false },
  { id: 'mock-3', area: 'mockInterviews', title: 'HR Round Simulation: Strengths, Failures & Company Fit', level: 'Intermediate', difficulty: 'Easy', estMins: 40, completed: false },
  { id: 'mock-4', area: 'mockInterviews', title: 'Full 60-Min End-to-End Placement Mock Interview', level: 'Placement-Ready', difficulty: 'Hard', estMins: 60, completed: false },
  { id: 'mock-5', area: 'mockInterviews', title: 'Review & Fix Recurring Interview Feedback Gaps', level: 'Placement-Ready', difficulty: 'Medium', estMins: 45, completed: false },
];

export const INITIAL_PROJECTS = [
  {
    id: 'p1',
    name: 'PrepPath — Placement Preparation Tracker',
    stack: ['React', 'Tailwind CSS', 'Vite'],
    status: 'Deployed',
    githubUrl: 'https://github.com/student/preppath',
    architectureNotes: 'Component-driven SPA with localStorage persistence, diagnostic scoring engine, and SVG analytics.',
    starReady: true,
  },
  {
    id: 'p2',
    name: 'CampusSync — Smart Event & Club Portal',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'React'],
    status: 'In Progress',
    githubUrl: 'https://github.com/student/campussync',
    architectureNotes: 'Role-based auth, RESTful APIs, RSVP queue handling with indexed queries.',
    starReady: false,
  },
];

export const INITIAL_MOCK_LOGS = [
  {
    id: 'm1',
    date: '2026-12-03',
    type: 'Technical (DSA + Core)',
    interviewer: 'Peer Mock — Senior SDE',
    score: 58,
    notes: 'Solved array problem cleanly, struggled with graph edge cases and OS deadlock recovery.',
  },
  {
    id: 'm2',
    date: '2026-12-06',
    type: 'HR + Behavioral',
    interviewer: 'Self-Recorded Simulation',
    score: 72,
    notes: 'Good self-intro energy; need stronger metrics when describing teamwork conflict resolution.',
  },
];

export const PRACTICE_QUIZZES = {
  aptitude: [
    {
      id: 'qa1',
      question: 'A student increases study speed by 25%. By what percentage does the time taken to finish a fixed syllabus decrease?',
      options: ['20%', '25%', '16.67%', '15%'],
      answer: 0,
      explanation: 'If speed becomes 5/4 of original, time becomes 4/5, which is a 1/5 = 20% reduction.',
    },
    {
      id: 'qa2',
      question: 'In a class of 60 students, 40% are strong in DSA and 50% in Aptitude. If 20% are strong in both, how many are strong in neither?',
      options: ['12', '18', '24', '30'],
      answer: 1,
      explanation: 'Strong in at least one = 40% + 50% - 20% = 70%. Neither = 30% of 60 = 18.',
    },
    {
      id: 'qa3',
      question: 'How many 4-letter words (with or without meaning) can be formed from the letters of "PATH" without repetition?',
      options: ['12', '16', '24', '32'],
      answer: 2,
      explanation: '4 distinct letters arranged in 4 places = 4! = 24.',
    },
    {
      id: 'qa4',
      question: 'Find the next term in the series: 3, 7, 15, 31, 63, ?',
      options: ['95', '125', '127', '129'],
      answer: 2,
      explanation: 'Each term is (previous * 2) + 1: 63 * 2 + 1 = 127.',
    },
  ],
  dsa: [
    {
      id: 'qd1',
      question: 'What is the worst-case time complexity of searching an element in a balanced Binary Search Tree (e.g., AVL Tree) with n nodes?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 1,
      explanation: 'A balanced BST maintains height O(log n), guaranteeing O(log n) search time.',
    },
    {
      id: 'qd2',
      question: 'Which data structure is best suited for implementing BFS (Breadth-First Search) on a graph?',
      options: ['Stack', 'Priority Queue', 'Queue', 'Disjoint Set'],
      answer: 2,
      explanation: 'BFS explores level by level in FIFO order, which uses a Queue.',
    },
    {
      id: 'qd3',
      question: 'What is the optimal time complexity to find the maximum subarray sum (Kadane’s Algorithm)?',
      options: ['O(n^2)', 'O(n log n)', 'O(n)', 'O(log n)'],
      answer: 2,
      explanation: 'Kadane’s Algorithm computes running max subarray sum in a single O(n) pass with O(1) space.',
    },
    {
      id: 'qd4',
      question: 'Which sorting algorithm is NOT comparison-based?',
      options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Counting Sort'],
      answer: 3,
      explanation: 'Counting Sort uses frequency buckets rather than pairwise comparisons.',
    },
  ],
  core: [
    {
      id: 'qc1',
      question: 'In DBMS, which normal form eliminates transitive functional dependencies?',
      options: ['1NF', '2NF', '3NF', 'BCNF'],
      answer: 2,
      explanation: 'Third Normal Form (3NF) requires 2NF plus no transitive dependencies of non-prime attributes on candidate keys.',
    },
    {
      id: 'qc2',
      question: 'Which of the following is NOT one of the four Coffman conditions for a deadlock?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
      answer: 2,
      explanation: 'The condition is "No Preemption", not Preemption.',
    },
    {
      id: 'qc3',
      question: 'Which HTTP status code indicates that a resource was successfully created on the server?',
      options: ['200 OK', '201 Created', '204 No Content', '301 Moved Permanently'],
      answer: 1,
      explanation: '201 Created indicates a request succeeded and resulted in a new resource being created.',
    },
    {
      id: 'qc4',
      question: 'In OOP, what does Runtime Polymorphism typically rely on?',
      options: ['Method Overloading', 'Method Overriding', 'Constructor Chaining', 'Static Binding'],
      answer: 1,
      explanation: 'Runtime polymorphism (dynamic dispatch) resolves overridden methods based on the actual object type at runtime.',
    },
  ],
  communication: [
    {
      id: 'qcm1',
      question: 'In the STAR framework for behavioral interviews, what does the "R" stand for?',
      options: ['Reason', 'Responsibility', 'Result', 'Reflection'],
      answer: 2,
      explanation: 'STAR stands for Situation, Task, Action, Result — highlighting measurable outcomes.',
    },
    {
      id: 'qcm2',
      question: 'When asked "Tell me about yourself" in a campus placement interview, what is the ideal duration?',
      options: ['15 seconds', '60–90 seconds', '4–5 minutes', '10 minutes'],
      answer: 1,
      explanation: '60–90 seconds is crisp, structured (Present -> Past -> Future fit), and keeps interviewer engagement high.',
    },
    {
      id: 'qcm3',
      question: 'If you don’t know the answer to a technical question during an interview, what is the best approach?',
      options: [
        'Stay silent until they move on',
        'Guess confidently and hope it sounds right',
        'Acknowledge the gap honestly and reason from fundamentals',
        'Change the topic to your favorite project',
      ],
      answer: 2,
      explanation: 'Interviewers value honesty plus structured problem-solving from first principles.',
    },
  ],
};

export const MOCK_INTERVIEW_PROMPTS = [
  {
    id: 'mi1',
    category: 'HR & Behavioral',
    prompt: 'Tell me about a time you faced a tight deadline or technical blocker in a project. How did you handle it?',
    tips: ['Use STAR (Situation, Task, Action, Result)', 'Focus on what YOU specifically did', 'End with a measurable takeaway'],
  },
  {
    id: 'mi2',
    category: 'Technical Deep Dive',
    prompt: 'Walk me through the architecture of your best project. Why did you choose that tech stack and what would you improve?',
    tips: ['Explain data flow end-to-end', 'Mention trade-offs (SQL vs NoSQL, state management)', 'Discuss scaling or edge cases'],
  },
  {
    id: 'mi3',
    category: 'DSA Problem-Solving',
    prompt: 'Given an array of integers and a target sum, explain how you optimize finding two numbers that add up to the target.',
    tips: ['Start with O(n^2) brute force', 'Optimize using HashMap to O(n) time / O(n) space', 'Mention duplicate & negative number edge cases'],
  },
  {
    id: 'mi4',
    category: 'Core CS',
    prompt: 'What happens under the hood from the moment you type a URL in the browser until the page renders?',
    tips: ['DNS lookup -> TCP handshake -> TLS -> HTTP request', 'Server/CDN response -> HTML/CSSOM/DOM -> Render tree', 'Keep explanations structured layer by layer'],
  },
];

export const DIAGNOSTIC_SURVEY_QUESTIONS = [
  {
    id: 'diag-apt',
    area: 'aptitude',
    question: 'Aptitude Check: A train 150m long passes a pole in 15 seconds. What is its speed in km/hr?',
    options: ['30 km/hr', '36 km/hr', '45 km/hr', '54 km/hr'],
    answer: 1,
  },
  {
    id: 'diag-dsa',
    area: 'dsa',
    question: 'DSA Check: Which traversal of a Binary Search Tree yields elements in sorted ascending order?',
    options: ['Preorder', 'Inorder', 'Postorder', 'Level Order'],
    answer: 1,
  },
  {
    id: 'diag-core',
    area: 'core',
    question: 'Core CS Check: Which SQL command removes all rows from a table without logging individual row deletions?',
    options: ['DELETE', 'DROP', 'TRUNCATE', 'REMOVE'],
    answer: 2,
  },
  {
    id: 'diag-comm',
    area: 'communication',
    question: 'Communication Check: Which opening is strongest when answering "Why should we hire you?"',
    options: [
      'Because I really need a job right now.',
      'I am hardworking and a quick learner.',
      'My hands-on projects in React/APIs plus consistent DSA practice align directly with your SDE requirements.',
      'I got good grades in my first year.',
    ],
    answer: 2,
  },
];

export const DEMO_USER_STATE = {
  profile: {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@campus.edu',
    college: 'B.Tech CSE — Final Year',
    targetRole: 'Software Development Engineer (SDE)',
    targetTimeline: '3 Months (Campus Placement Drive)',
    dailyGoalMins: 90,
    onboardingCompleted: true,
    streakDays: 6,
    lastLoggedDate: '2026-12-07',
  },
  // Illustrative baseline matching the project specification (70, 35, 60, 50, 80, 20)
  baselineScores: {
    aptitude: 70,
    dsa: 35,
    core: 60,
    communication: 50,
    projects: 80,
    mockInterviews: 20,
  },
  // Current scores (showing measurable improvement from baseline + linked to tasks/quizzes)
  currentScores: {
    aptitude: 74,
    dsa: 46,
    core: 65,
    communication: 58,
    projects: 84,
    mockInterviews: 34,
  },
  tasks: INITIAL_TASKS,
  projects: INITIAL_PROJECTS,
  mockLogs: INITIAL_MOCK_LOGS,
  quizHistory: [
    { id: 'qh1', area: 'aptitude', score: 75, total: 4, correct: 3, date: '2026-12-04' },
    { id: 'qh2', area: 'dsa', score: 50, total: 4, correct: 2, date: '2026-12-05' },
    { id: 'qh3', area: 'core', score: 75, total: 4, correct: 3, date: '2026-12-06' },
  ],
  weeklyActivity: [
    { day: 'Mon', mins: 65, tasks: 2 },
    { day: 'Tue', mins: 95, tasks: 3 },
    { day: 'Wed', mins: 80, tasks: 2 },
    { day: 'Thu', mins: 110, tasks: 4 },
    { day: 'Fri', mins: 70, tasks: 2 },
    { day: 'Sat', mins: 120, tasks: 4 },
    { day: 'Sun', mins: 45, tasks: 1 },
  ],
};

export function computeAreaScore(areaId, tasks, baselineScore, extraBoost = 0) {
  const areaTasks = tasks.filter((t) => t.area === areaId);
  if (areaTasks.length === 0) return baselineScore;
  const completedCount = areaTasks.filter((t) => t.completed).length;
  const completionPct = Math.round((completedCount / areaTasks.length) * 100);
  // Blend starting baseline with completed roadmap milestones & practice boosts
  const blended = Math.round(baselineScore * 0.45 + completionPct * 0.55 + extraBoost);
  return Math.max(5, Math.min(100, blended));
}

export function computeOverallReadiness(scores) {
  let total = 0;
  for (const area of AREA_META) {
    total += (scores[area.id] ?? 0) * area.weight;
  }
  return Math.round(total);
}

export function getReadinessStatus(score) {
  if (score >= 80) return { label: 'Placement-Ready', color: '#10B981', bg: '#D1FAE5', note: 'Strong across core areas. Keep sharpening mock rounds.' };
  if (score >= 65) return { label: 'Getting Close', color: '#7C2AE8', bg: '#F3EBFF', note: 'Good momentum! Close your bottom 2 skill gaps next.' };
  if (score >= 45) return { label: 'Building Foundation', color: '#F59E0B', bg: '#FEF3C7', note: 'Consistent daily focus on weak areas will boost readiness fast.' };
  return { label: 'Early Stage', color: '#EF4444', bg: '#FEE2E2', note: 'Follow the structured roadmap step-by-step from today.' };
}

export function getSkillGaps(scores, baselineScores) {
  return AREA_META.map((area) => {
    const current = scores[area.id] ?? 0;
    const baseline = baselineScores[area.id] ?? 0;
    const delta = current - baseline;
    let severity = 'Strong';
    if (current < 45) severity = 'Critical Gap';
    else if (current < 65) severity = 'Needs Focus';
    else if (current < 78) severity = 'Developing';
    return {
      ...area,
      current,
      baseline,
      delta,
      severity,
    };
  }).sort((a, b) => a.current - b.current);
}
