export interface Resource {
  label: string;
  type: "youtube" | "docs";
  url: string;
}

export interface DayData {
  day: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  gradient: string;
  border: string;
  topics: string[];
  resources: Resource[];
  tasks: string[];
  outcomes: string[];
}

export const courseData: DayData[] = [
  {
    day: 1,
    title: "System Foundations",
    subtitle: "Internet, Networking & Linux Basics",
    icon: "🌐",
    color: "#00ff88",
    gradient: "linear-gradient(135deg, #00ff8820, #00d4ff10)",
    border: "#00ff88",
    topics: [
      "How internet & browsers work",
      "Client → Server → Response Lifecycle",
      "Linux intro (commands, navigation)",
      "Networking basics (IP, DNS, Ports)",
      "SSH & remote access",
      "VS Code & terminal usage",
    ],
    resources: [
      { label: "How the Internet Works", type: "youtube", url: "https://www.youtube.com/results?search_query=how+internet+works+explained" },
      { label: "Networking Basics – Full Course", type: "youtube", url: "https://www.youtube.com/results?search_query=networking+basics+for+beginners" },
      { label: "Linux Basics – Abhishek Veeramalla", type: "youtube", url: "https://www.youtube.com/results?search_query=linux+basics+abhishek+veeramalla" },
      { label: "MDN Web Docs", type: "docs", url: "https://developer.mozilla.org/en-US/docs/Learn" },
    ],
    tasks: [
      "Setup Linux VM using VirtualBox or VMware",
      "Install basic tools (curl, wget, vim, git)",
      "Access your VM via SSH from your host machine",
      "Navigate the file system using ls, cd, pwd",
    ],
    outcomes: [
      "Understands how the internet works end-to-end",
      "Comfortable with basic Linux commands",
      "Ready to dive into DevOps workflows",
    ],
  },
  {
    day: 2,
    title: "On-Prem & Linux Deep Dive",
    subtitle: "Servers, VMs & Core OS Skills",
    icon: "🖥️",
    color: "#ff6b35",
    gradient: "linear-gradient(135deg, #ff6b3520, #ff9f4320)",
    border: "#ff6b35",
    topics: [
      "Physical server vs Virtual machine",
      "Hypervisors (VMware)",
      "CPU, RAM, Storage allocation",
      "Networking modes (NAT, Bridge)",
      "File system (/etc, /var, /opt)",
      "Users, permissions & process management",
      "Package management (yum/apt) & Cron jobs",
    ],
    resources: [
      { label: "VMware Basics Tutorial", type: "youtube", url: "https://www.youtube.com/results?search_query=vmware+basics+tutorial+for+beginners" },
      { label: "Linux Full Course – freeCodeCamp", type: "youtube", url: "https://www.youtube.com/watch?v=zRw0SKQ9XAo" },
      { label: "Linux Command Cheat Sheet", type: "docs", url: "https://cheatography.com/davechild/cheat-sheets/linux-command-line/" },
      { label: "Nginx Intro Guide", type: "docs", url: "https://nginx.org/en/docs/beginners_guide.html" },
    ],
    tasks: [
      "Create a new VM and allocate CPU/RAM resources",
      "Deploy a sample Node.js or Python application",
      "Access your app via browser using port forwarding",
      "Create users, set permissions, monitor with ps/top",
      "Set up a cron job to run a script every minute",
    ],
    outcomes: [
      "Understands how physical & virtual servers work",
      "Strong Linux command-line skills",
      "Can monitor and troubleshoot server issues",
    ],
  },
  {
    day: 3,
    title: "Networking & Web Flow",
    subtitle: "How Real Systems Communicate",
    icon: "🔗",
    color: "#a855f7",
    gradient: "linear-gradient(135deg, #a855f720, #7c3aed10)",
    border: "#a855f7",
    topics: [
      "OSI Model (practical understanding)",
      "DNS → Server flow in detail",
      "HTTP vs HTTPS differences",
      "Reverse proxy with Nginx",
      "SSL/TLS certificate basics",
      "Firewall rules & port management",
    ],
    resources: [
      { label: "Networking Crash Course", type: "youtube", url: "https://www.youtube.com/results?search_query=networking+crash+course+devops" },
      { label: "OSI Model Explained", type: "youtube", url: "https://www.youtube.com/results?search_query=osi+model+explained+simply" },
      { label: "Nginx Reverse Proxy Guide", type: "docs", url: "https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/" },
      { label: "SSL/TLS Explained", type: "youtube", url: "https://www.youtube.com/results?search_query=ssl+tls+explained+beginners" },
    ],
    tasks: [
      "Install and configure Nginx on your Linux VM",
      "Set up Nginx as a reverse proxy to your app",
      "Configure a self-signed SSL certificate",
      "Access your application via domain/port with HTTPS",
      "Write firewall rules using ufw or iptables",
    ],
    outcomes: [
      "Understands full request-to-response flow",
      "Configures Nginx reverse proxy with SSL",
      "Can debug real-world network issues",
    ],
  },
  {
    day: 4,
    title: "Cloud Fundamentals (AWS)",
    subtitle: "Move from On-Prem to the Cloud",
    icon: "☁️",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #f59e0b20, #fbbf2410)",
    border: "#f59e0b",
    topics: [
      "Cloud vs On-Prem: the real difference",
      "AWS EC2 – virtual machines in cloud",
      "VPC, Subnets & availability zones",
      "Security Groups (cloud firewall)",
      "Public vs Private subnet setup",
      "AWS Free Tier account setup",
      "IAM roles and access management basics",
    ],
    resources: [
      { label: "AWS Beginner Course – freeCodeCamp", type: "youtube", url: "https://www.youtube.com/watch?v=ulprqHHWlng" },
      { label: "AWS Documentation", type: "docs", url: "https://docs.aws.amazon.com/ec2/index.html" },
      { label: "AWS VPC Explained", type: "youtube", url: "https://www.youtube.com/results?search_query=aws+vpc+explained+beginners" },
      { label: "AWS Free Tier", type: "docs", url: "https://aws.amazon.com/free/" },
    ],
    tasks: [
      "Create a free-tier AWS account",
      "Launch an EC2 instance (t2.micro)",
      "Create and configure a VPC with public subnet",
      "Set up Security Groups for HTTP/HTTPS/SSH",
      "Deploy your application on EC2 & access from browser",
    ],
    outcomes: [
      "Runs applications in the cloud",
      "Understands cloud infrastructure setup",
      "Comfortable with AWS console and EC2",
    ],
  },
  {
    day: 5,
    title: "Scaling, HA & CI/CD",
    subtitle: "Handle Traffic & Automate Deployments",
    icon: "⚡",
    color: "#06b6d4",
    gradient: "linear-gradient(135deg, #06b6d420, #0891b210)",
    border: "#06b6d4",
    topics: [
      "Load Balancer (ALB/NLB) on AWS",
      "Auto Scaling groups & health checks",
      "Stateless vs Stateful applications",
      "CDN basics with CloudFront",
      "What is DevOps (real meaning)",
      "Git workflow (branching, PRs, merging)",
      "CI/CD pipeline concepts with Jenkins",
      "SonarQube for code quality",
    ],
    resources: [
      { label: "AWS Load Balancer Docs", type: "docs", url: "https://docs.aws.amazon.com/elasticloadbalancing/" },
      { label: "Jenkins Tutorial – freeCodeCamp", type: "youtube", url: "https://www.youtube.com/results?search_query=jenkins+tutorial+freeCodeCamp" },
      { label: "Git & GitHub Guide", type: "youtube", url: "https://www.youtube.com/results?search_query=git+and+github+full+course+beginners" },
      { label: "SonarQube Setup", type: "youtube", url: "https://www.youtube.com/results?search_query=sonarqube+jenkins+integration" },
    ],
    tasks: [
      "Set up an Application Load Balancer on AWS",
      "Connect 2 EC2 instances behind the ALB",
      "Configure Auto Scaling group (min 1, max 3)",
      "Push your app code to GitHub",
      "Create a Jenkins pipeline (Build → Test → Deploy)",
    ],
    outcomes: [
      "Handles high traffic with load balancing",
      "Automates deployments end-to-end",
      "Understands production-level scaling",
    ],
  },
  {
    day: 6,
    title: "Containers & IaC",
    subtitle: "Docker + Terraform for Modern Infra",
    icon: "🐳",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #10b98120, #059e6f10)",
    border: "#10b981",
    topics: [
      "Docker basics & architecture",
      "Writing Dockerfiles",
      "Images vs Containers explained",
      "Docker Compose for multi-service apps",
      "Container networking & volumes",
      "What is Infrastructure as Code (IaC)",
      "Terraform: providers, resources, variables",
      "Terraform workflow: init → plan → apply → destroy",
    ],
    resources: [
      { label: "Docker Full Course – freeCodeCamp", type: "youtube", url: "https://www.youtube.com/results?search_query=docker+full+course+freeCodeCamp" },
      { label: "Terraform Full Course – freeCodeCamp", type: "youtube", url: "https://www.youtube.com/results?search_query=terraform+full+course+freeCodeCamp" },
      { label: "HashiCorp Terraform Docs", type: "docs", url: "https://developer.hashicorp.com/terraform/docs" },
      { label: "Docker Documentation", type: "docs", url: "https://docs.docker.com/get-started/" },
    ],
    tasks: [
      "Write a Dockerfile for your application",
      "Build and run your Docker image locally",
      "Set up Docker Compose with app + database",
      "Write Terraform code to create EC2 + VPC",
      "Run terraform init → validate → plan → apply",
    ],
    outcomes: [
      "Dockerizes and deploys containerized apps",
      "Automates cloud infrastructure with Terraform",
      "Understands modern infrastructure management",
    ],
  },
  {
    day: 7,
    title: "Monitoring & Final Project",
    subtitle: "Prometheus, Grafana & Full Pipeline",
    icon: "🚀",
    color: "#f43f5e",
    gradient: "linear-gradient(135deg, #f43f5e20, #e1193510)",
    border: "#f43f5e",
    topics: [
      "Monitoring concepts: Metrics, Logs & Traces",
      "Prometheus setup & scraping targets",
      "Node Exporter for system metrics",
      "Grafana dashboards & visualization",
      "CPU & Memory alerts setup",
      "End-to-end architecture design",
      "Full CI/CD + Docker + Nginx + ALB pipeline",
      "Production health checks & alerting",
    ],
    resources: [
      { label: "Prometheus & Grafana – TechWorld with Nana", type: "youtube", url: "https://www.youtube.com/results?search_query=prometheus+grafana+techworld+with+nana" },
      { label: "Grafana Documentation", type: "docs", url: "https://grafana.com/docs/grafana/latest/getting-started/" },
      { label: "End-to-End DevOps Project", type: "youtube", url: "https://www.youtube.com/results?search_query=end+to+end+devops+project+aws" },
      { label: "AWS Architecture Docs", type: "docs", url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html" },
    ],
    tasks: [
      "Install Prometheus + Node Exporter on EC2",
      "Set up Grafana and connect to Prometheus",
      "Create a dashboard: CPU, Memory, Disk panels",
      "Set alert rule: CPU > 80% sends notification",
      "Build FULL pipeline: Git → Jenkins → Docker → EC2 → Nginx → ALB → Grafana",
    ],
    outcomes: [
      "Monitors systems with Prometheus & Grafana",
      "Builds a complete production-ready DevOps pipeline",
      "Job-ready with real-world project experience",
    ],
  },
];
