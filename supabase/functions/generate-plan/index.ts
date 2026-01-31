import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface Task {
  step: number;
  title: string;
  description: string;
  estimatedTime: string;
}

interface TaskPlan {
  goal: string;
  timeline: string;
  difficulty: string;
  tasks: Task[];
  totalTime: string;
}

interface RequestBody {
  goal: string;
  timeline: string;
  difficulty: string;
}

function generateTaskPlan(goal: string, timelineDays: number, difficulty: string): TaskPlan {
  const taskCount = Math.ceil(timelineDays / 5);
  const tasks: Task[] = [];

  const hoursPerTask = difficulty === 'easy' ? 5 : 10;
  const totalHours = taskCount * hoursPerTask;

  const taskTemplates = [
    {
      title: "Research and Planning",
      description: `Research ${goal} thoroughly. Define clear objectives, gather resources, and create a detailed roadmap.`,
    },
    {
      title: "Foundation Setup",
      description: `Set up the foundational elements needed for ${goal}. This includes tools, accounts, and basic structure.`,
    },
    {
      title: "Initial Development",
      description: "Start building the core components. Focus on getting the basics right before adding complexity.",
    },
    {
      title: "Core Implementation",
      description: "Develop the main features and functionality. This is where the bulk of the work happens.",
    },
    {
      title: "Enhancement Phase",
      description: "Add advanced features, polish existing work, and improve user experience.",
    },
    {
      title: "Testing and Iteration",
      description: "Thoroughly test everything, gather feedback, and make necessary improvements.",
    },
    {
      title: "Optimization",
      description: "Optimize performance, fix bugs, and ensure everything runs smoothly.",
    },
    {
      title: "Final Polish",
      description: "Add finishing touches, ensure quality standards are met, and prepare for completion.",
    },
    {
      title: "Launch Preparation",
      description: "Prepare marketing materials, documentation, and launch strategy.",
    },
    {
      title: "Deployment and Launch",
      description: "Deploy to production, announce to target audience, and monitor initial reception.",
    },
  ];

  for (let i = 0; i < Math.min(taskCount, taskTemplates.length); i++) {
    const timeEstimate = difficulty === 'easy'
      ? `${Math.floor(hoursPerTask * 0.8)}-${hoursPerTask} hours`
      : `${hoursPerTask}-${Math.ceil(hoursPerTask * 1.2)} hours`;

    tasks.push({
      step: i + 1,
      title: taskTemplates[i].title,
      description: taskTemplates[i].description,
      estimatedTime: timeEstimate,
    });
  }

  return {
    goal,
    timeline: `${timelineDays} days`,
    difficulty,
    tasks,
    totalTime: `${totalHours} hours`,
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { goal, timeline, difficulty }: RequestBody = await req.json();

    if (!goal || !timeline || !difficulty) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: goal, timeline, difficulty" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const timelineDays = parseInt(timeline);
    if (isNaN(timelineDays) || timelineDays <= 0) {
      return new Response(
        JSON.stringify({ error: "Timeline must be a positive number" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const plan = generateTaskPlan(goal, timelineDays, difficulty);

    return new Response(
      JSON.stringify(plan),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to generate plan", details: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
