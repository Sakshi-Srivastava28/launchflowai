export interface ProductPlan {
  productName: string;
  summary: string;
  targetUsers: string[];
  features: string[];
  requirements: { title: string; description: string; priority: string }[];
  tasks: { title: string; category: string; priority: string }[];
  roadmap: { phase: string; tasks: string[] }[];
  metrics: { features: number; requirements: number; tasks: number; phases: number };
}

export function generateProductPlan(idea: string): ProductPlan {
  const lowerIdea = idea.toLowerCase();
  
  // Keyword matching
  const isFitness = lowerIdea.includes('fitness') || lowerIdea.includes('workout') || lowerIdea.includes('exercise');
  const isStudent = lowerIdea.includes('student') || lowerIdea.includes('internship') || lowerIdea.includes('college') || lowerIdea.includes('campus');
  const isFood = lowerIdea.includes('food') || lowerIdea.includes('delivery') || lowerIdea.includes('meal');
  const isResume = lowerIdea.includes('resume') || lowerIdea.includes('cv') || lowerIdea.includes('career');

  let productName = "Your Custom Product";
  let summary = `An innovative platform designed to ${idea.slice(0, 100)}...`;
  let targetUsers = ["General Users", "Early Adopters"];
  let features = ["User Authentication", "Dashboard Analytics", "Real-time Notifications", "Settings Profile"];
  let requirements = [
    { title: "Core Architecture", description: "Design scalable backend schema and API.", priority: "High" },
    { title: "Onboarding Flow", description: "Create a seamless signup and initial setup experience.", priority: "High" },
    { title: "Dashboard UI", description: "Implement main user interface with overview metrics.", priority: "Medium" },
    { title: "Notification System", description: "Email and in-app alerts for critical events.", priority: "Low" }
  ];
  let tasks = [
    { title: "Setup Database", category: "Backend", priority: "High" },
    { title: "Design System", category: "Design", priority: "Medium" },
    { title: "Implement Login", category: "Frontend", priority: "High" },
    { title: "Configure CI/CD", category: "DevOps", priority: "Low" }
  ];

  if (isFitness) {
    productName = "FitTrack Pro";
    summary = "A comprehensive AI-driven fitness application offering customized workout routines and progress tracking.";
    targetUsers = ["Beginners", "Fitness Enthusiasts", "Personal Trainers"];
    features = ["Personalized workout plans", "AI fitness coach", "Progress tracking", "Beginner exercise library", "Nutrition guidance", "Daily reminders"];
    requirements = [
      { title: "AI Workout Planner", description: "Generate personalized beginner-friendly workout plans based on the user's goals.", priority: "High" },
      { title: "Exercise Video Library", description: "Integrate a categorized media library for correct forms.", priority: "Medium" },
      { title: "Wearable Integration", description: "Sync data with Apple Health and Google Fit.", priority: "Low" },
      { title: "Nutrition Tracker", description: "Allow users to log meals and track macros easily.", priority: "High" }
    ];
    tasks = [
      { title: "Build recommendation engine", category: "AI", priority: "High" },
      { title: "Design onboarding flow", category: "Design", priority: "High" },
      { title: "Implement progress dashboard", category: "Frontend", priority: "Medium" },
      { title: "Create API for wearables", category: "Backend", priority: "Low" }
    ];
  } else if (isStudent) {
    productName = "CampusConnect";
    summary = "A dedicated portal connecting students with exclusive internship opportunities and career development tools.";
    targetUsers = ["University Students", "Recent Graduates", "Corporate Recruiters"];
    features = ["Verified student profiles", "Company discovery board", "One-click application", "Resume parsing", "Interview scheduling", "Skill badges"];
    requirements = [
      { title: "Student Profile Engine", description: "Allow students to build comprehensive portfolios and upload resumes.", priority: "High" },
      { title: "Job Matching Algorithm", description: "Match open internships with student skills automatically.", priority: "High" },
      { title: "Recruiter Dashboard", description: "Enable companies to track applicants and schedule interviews.", priority: "Medium" },
      { title: "University SSO", description: "Integrate SAML/OAuth for .edu email verification.", priority: "Low" }
    ];
    tasks = [
      { title: "Create user profile system", category: "Frontend", priority: "High" },
      { title: "Develop matching algorithm", category: "Backend", priority: "High" },
      { title: "Design application tracker", category: "Design", priority: "Medium" },
      { title: "Setup University Auth", category: "Security", priority: "Low" }
    ];
  } else if (isFood) {
    productName = "CampusCrave";
    summary = "A hyper-local food delivery application optimizing restaurant ordering for college campuses and dorms.";
    targetUsers = ["College Students", "Local Restaurants", "Campus Couriers"];
    features = ["Dorm-specific delivery zones", "Group ordering", "Meal plan integration", "Live order tracking", "Student discounts", "Late-night filters"];
    requirements = [
      { title: "Location Mapping", description: "Custom campus maps to accurately locate specific dorm buildings.", priority: "High" },
      { title: "Group Order Cart", description: "Allow multiple users to add to a single cart to split delivery fees.", priority: "Medium" },
      { title: "Restaurant Merchant Portal", description: "Tablet-friendly UI for restaurants to accept/reject orders.", priority: "High" },
      { title: "Payment Gateway", description: "Support student cards and Apple/Google Pay.", priority: "High" }
    ];
    tasks = [
      { title: "Integrate Maps API", category: "Frontend", priority: "High" },
      { title: "Build group session sync", category: "Backend", priority: "High" },
      { title: "Design courier app view", category: "Design", priority: "Medium" },
      { title: "Configure Stripe payments", category: "FinOps", priority: "High" }
    ];
  } else if (isResume) {
    productName = "ResumeAI";
    summary = "An intelligent document analyzer that critiques and improves resumes against specific job descriptions.";
    targetUsers = ["Job Seekers", "Career Coaches"];
    features = ["PDF/Word parsing", "ATS score prediction", "Keyword optimization", "Grammar & tone check", "Cover letter generator"];
    requirements = [
      { title: "Document Parser", description: "Accurately extract text blocks and formatting from PDF files.", priority: "High" },
      { title: "ATS Scoring Engine", description: "Compare extracted text against target job descriptions using NLP.", priority: "High" },
      { title: "Feedback UI", description: "Highlight weak verbs and suggest improvements directly on the document view.", priority: "Medium" },
      { title: "Export to PDF", description: "Generate beautiful, ATS-friendly templates.", priority: "Medium" }
    ];
    tasks = [
      { title: "Implement PDF parser", category: "Backend", priority: "High" },
      { title: "Train/Integrate NLP model", category: "AI", priority: "High" },
      { title: "Build document viewer", category: "Frontend", priority: "Medium" },
      { title: "Design export templates", category: "Design", priority: "Low" }
    ];
  }

  const roadmap = [
    { phase: "01 Discovery", tasks: [tasks[0]?.title || "Market Research", "Define target users"] },
    { phase: "02 MVP", tasks: [tasks[1]?.title || "Build core feature", tasks[2]?.title || "Create auth"] },
    { phase: "03 Beta", tasks: ["Test with users", "Fix major issues"] },
    { phase: "04 Launch", tasks: ["Production deployment", "Analytics setup"] }
  ];

  return {
    productName,
    summary,
    targetUsers,
    features,
    requirements,
    tasks,
    roadmap,
    metrics: {
      features: features.length,
      requirements: requirements.length,
      tasks: tasks.length + 5, // Just simulating a larger task pool
      phases: roadmap.length
    }
  };
}
