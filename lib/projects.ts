export type Project = {
  slug: string; number: string; title: string; eyebrow: string; summary: string; tags: string[];
  repo: string; demo?: string; status: string; role: string; year: string; color: string;
  problem: string; approach: string; decisions: { title: string; body: string }[];
  limitation: string; steps: { label: string; tech: string; detail: string }[];
  sources: { label: string; path: string }[];
};
export const profile = {
  name: 'Khusavant Choudhary', short: 'Khusavant', email: 'Khushavant1409@gmail.com',
  github: 'https://github.com/Khusavant', leetcode: 'https://leetcode.com/u/Khusavant/',
  linkedin: 'https://www.linkedin.com/in/khusavant-choudhary-546b48369/',
};
export const projects: Project[] = [
  {
    slug: 'student-os', number: '01', title: 'StudentOS', eyebrow: 'AGENTS × EVERYDAY LIFE',
    summary: 'A study dashboard and a voice agent, sharing one memory. Notes, plans, and reminders that connect the browser to the desktop.',
    tags: ['Next.js', 'Python', 'Supabase', 'Groq'], repo: 'Student-OS-Web-with-Agent', status: 'Working prototype',
    role: 'Web dashboard & voice agent integration', year: '2026', color: 'sage',
    problem: 'Study plans, course notes, and reminders tend to live in separate places. StudentOS explores a single system that can be used from a web dashboard or a desktop voice assistant.',
    approach: 'A Next.js dashboard and a local Python agent share a Supabase database. Event-based orchestration routes planning requests and uploaded notes to purpose-specific agents. The desktop layer adds voice input and local tools.',
    decisions: [
      { title: 'One shared state, two interfaces.', body: 'Supabase connects the web app and Python agent. A reminder created in one interface can be available to the other without maintaining two independent task lists.' },
      { title: 'Route by event, then specialize.', body: 'The orchestrator maps generate_plan to a planner and note_uploaded to a flashcard agent. Unknown events return a failure instead of silently invoking a default agent.' },
      { title: 'Keep desktop actions local.', body: 'The Python component owns microphone input and operating-system tools. The dashboard can stay focused on notes, study plans, and review.' },
    ],
    limitation: 'This is a prototype, not a hosted multi-user service. The scheduled orchestration path currently runs the planner; scheduled flashcard generation is explicitly a future step in the source.',
    steps: [
      { label: 'Capture', tech: 'Web / voice', detail: 'A student uploads a note or asks for a study plan. The Next.js interface and Python voice assistant provide separate entry points.' },
      { label: 'Route', tech: 'Orchestrator', detail: 'Typed events select the planner or flashcard agent. Unsupported events return an explicit error.' },
      { label: 'Reason', tech: 'Groq + agents', detail: 'Purpose-specific agents generate a plan or flashcards using the relevant study context.' },
      { label: 'Remember', tech: 'Supabase', detail: 'Plans, reminders, notes, and agent activity are stored in a database shared by the browser and desktop agent.' },
    ],
    sources: [{ label: 'Project architecture', path: 'README.md' }, { label: 'Event orchestrator', path: 'src/lib/agents/orchestrator.ts' }],
  },
  {
    slug: 'agentic-ai', number: '02', title: 'Agentic AI', eyebrow: 'VOICE → REASONING → ACTION',
    summary: 'A voice assistant that goes beyond answering. It routes spoken requests to desktop tools, with a confirmation step for closing apps.',
    tags: ['Python', 'Whisper', 'Groq', 'Tool routing'], repo: 'Agentic-AI', status: 'Beta',
    role: 'Modular voice assistant project', year: '2026', color: 'peach',
    problem: 'A useful voice assistant has to bridge messy audio, language understanding, and actual desktop actions. Each stage needs a clear responsibility and a sensible failure path.',
    approach: 'The Python project separates audio, model orchestration, memory, and tool handlers. Wake-word detection activates the pipeline; Whisper transcribes speech; a Groq-hosted model returns a conversational response or structured tool commands.',
    decisions: [
      { title: 'Treat tool calls as data.', body: 'A routing table maps recognized tool names to Python handlers. The controller parses either a single JSON command or a list, rather than mixing every action into a large prompt.' },
      { title: 'Pause before closing an app.', body: 'The controller stores a pending close_app action and asks for confirmation before execution. A subsequent reply resolves or cancels that pending action.' },
      { title: 'Separate audio from reasoning.', body: 'Wake-word detection, voice activity detection, transcription, and speech output live in audio modules. Model calls and conversation history have their own layer.' },
    ],
    limitation: 'The repository labels the assistant as beta. Audio processing includes local components, while the language model uses the Groq API; this is not a fully offline assistant. Desktop permissions and platform dependencies affect which tools run.',
    steps: [
      { label: 'Listen', tech: 'openWakeWord', detail: 'Wake-word detection activates the assistant. Voice activity detection helps identify speech before transcription.' },
      { label: 'Transcribe', tech: 'faster-whisper', detail: 'The local speech-to-text layer converts the audio into text for the model.' },
      { label: 'Route', tech: 'Groq + JSON', detail: 'The model proposes a reply or structured tool calls. The controller parses commands and checks the routing table.' },
      { label: 'Act', tech: 'Python tools', detail: 'Handlers perform supported actions. Closing an application enters a confirmation state before it can execute.' },
    ],
    sources: [{ label: 'Audio and model stack', path: 'README.md' }, { label: 'Tool routing & confirmation', path: 'src/agent/agent_controller.py' }],
  },
  {
    slug: 'neural-nexus', number: '03', title: 'Neural Nexus', eyebrow: 'PREDICT. EXPLAIN. RETAIN.',
    summary: 'Turning customer churn predictions into a CRM workflow, with explanations and LLM-assisted retention messages. A team capstone.',
    tags: ['React', 'FastAPI', 'Explainable AI', 'LLMs'], repo: 'Neural-Nexus-CRM', demo: 'https://neural-nexus-crm.vercel.app',
    status: 'Team capstone', role: 'Full-stack development, LLM & CRM', year: '2026', color: 'lavender',
    problem: 'A churn probability is only the beginning. A retention team needs a way to inspect a customer, understand the prediction, and decide how to respond.',
    approach: 'Team Neural Nexus brings machine learning, segmentation, deep learning, and explainability into a CRM. My documented responsibility is the full-stack application, LLM integration, and CRM experience. Teammates own the model, feature engineering, segmentation, and explainability work.',
    decisions: [
      { title: 'Put the prediction in a workflow.', body: 'Customer tables, customer detail pages, risk cards, and explanation panels make model outputs accessible through a React application.' },
      { title: 'Connect insight to a draft.', body: 'Backend generation endpoints support retention emails and call scripts. Generated text is a draft for review rather than an automatic message sent to a customer.' },
      { title: 'Make team ownership visible.', body: 'The repository assigns machine learning, segmentation, and deep learning to teammates. This case study focuses on my full-stack, LLM, and CRM responsibilities.' },
    ],
    limitation: 'The root README describes an early project phase while the repository contains later implementation work. No independently verified accuracy, deployment reliability, or production-scale results are claimed here.',
    steps: [
      { label: 'Explore', tech: 'React CRM', detail: 'The interface organizes customer records and gives business users a place to inspect risk and customer context.' },
      { label: 'Predict', tech: 'Team models', detail: 'Machine learning and deep learning components estimate churn risk. Model development belongs to the broader capstone team.' },
      { label: 'Explain', tech: 'SHAP', detail: 'Explainable AI modules provide factors behind predictions, surfaced through the CRM interface.' },
      { label: 'Draft', tech: 'LLM backend', detail: 'Generation endpoints prepare retention email and call-script drafts, which can be reviewed before use.' },
    ],
    sources: [{ label: 'Team responsibilities', path: 'README.md' }, { label: 'CRM implementation', path: 'Frontend_BackEnd/frontend/src/pages/CustomerDetail.jsx' }, { label: 'Retention generation', path: 'Frontend_BackEnd/backend/llm_email_generator.py' }],
  },
  {
    slug: 'fridge-vision', number: '04', title: 'FridgeVision', eyebrow: 'COMPUTER VISION IN THE BROWSER',
    summary: 'An experiment in detecting groceries locally in the browser, then connecting the detections to recipes and nutrition estimates.',
    tags: ['TensorFlow.js', 'COCO-SSD', 'React', 'WebGL'], repo: 'Demo-Project-on-DL', demo: 'https://demo-project-on-dl.vercel.app', status: 'Browser experiment',
    role: 'Computer vision web project', year: '2026', color: 'sage',
    problem: 'Can an everyday browser turn a grocery photo into something useful, without running a dedicated inference server?',
    approach: 'TensorFlow.js runs COCO-SSD and MobileNet in the browser. Canvas preprocessing and non-maximum suppression support detection, with a crop inspector to examine individual results. Detected ingredients feed recipe matching and nutrition estimates.',
    decisions: [
      { title: 'Run inference in the browser.', body: 'WebGL-backed TensorFlow.js avoids the need for a separate inference server. Model loading and device capability become important parts of the experience.' },
      { title: 'Make detections inspectable.', body: 'A bounding-box canvas and crop inspector let a visitor examine the objects the model found instead of only seeing a final label.' },
      { title: 'Separate detection from advice.', body: 'Recipe and nutrition utilities consume predicted labels. The usefulness of downstream suggestions depends on the accuracy and coverage of those labels.' },
    ],
    limitation: 'General-purpose object classes do not cover every grocery. Nutrition and freshness suggestions are estimates, not measurements or food-safety assessments. No benchmark accuracy is claimed.',
    steps: [
      { label: 'Input', tech: 'Photo / camera', detail: 'The browser accepts an image or webcam frame for analysis.' },
      { label: 'Prepare', tech: 'Canvas', detail: 'Image preprocessing adjusts the input before it is passed to the models.' },
      { label: 'Detect', tech: 'TensorFlow.js', detail: 'COCO-SSD detects objects and MobileNet supports classification. Non-maximum suppression reduces overlapping detections.' },
      { label: 'Explore', tech: 'React', detail: 'Bounding boxes, crop inspection, recipes, and approximate nutrition make the model outputs inspectable.' },
    ],
    sources: [{ label: 'Model architecture', path: 'README.md' }, { label: 'Model loader', path: 'src/hooks/useModelLoader.js' }],
  },
];
export const repoUrl = (p: Project) => `https://github.com/Khusavant/${p.repo}`;
