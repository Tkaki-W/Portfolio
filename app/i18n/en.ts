import type { Dict } from "./ja";

// English text. Same shape as ja.ts
export const en: Dict = {
  switchTo: "日本語",
  historyTitle: "History",
  history: [
    { year: "summer 2018", title: "Started programming", body: "Began learning web languages such as HTML and CSS" },
    { year: "summer 2020", title: "Super Mario website", body: "Built a website with HTML, CSS, and jQuery" },
    { year: "2020~2021", title: "President of the physics club", body: "Led the whole club in making things: a Rube Goldberg machine, physics experiments recreated in Unity, and a wire-maze electronics game" },
    { year: "spring 2023", title: "Entered university", body: "Entered the Department of Modern Mechanical Engineering, School of Creative Science and Engineering, Waseda University" },
    { year: "summer 2023", title: "Joined the university robotics club", body: "Wrote robot programs in C++ and competed in F3RC and other contests" },
    { year: "winter 2023", title: "University competition", body: "Built an anime-themed task manager in Processing and C++ and won the TA Award" },
    { year: "spring 2025", title: "Started research", body: "Started research at Iwata Lab" },
    { year: "summer 2025", title: "Started learning React", body: "Built this portfolio site" },
    { year: "fall 2025", title: "Started an internship", body: "Working on test automation and scan data analysis for 3D body scanners at Spacevision Inc." },
    { year: "winter 2025", title: "Pre-thesis project", body: "As preliminary research for my thesis, worked on controlling a drone that follows construction machinery" },
    { year: "spring 2026", title: "Bachelor's thesis", body: "Research on controlling a palpation robot with machine learning" },
    { year: "spring 2027", title: "Graduate school (planned)", body: "Passed the entrance exam for the Department of Information Physics and Computing, Graduate School of Information Science and Technology, The University of Tokyo" },
  ],
  researchTitle: "Research",
  research: [
    { title: "Palpation robot (bachelor's thesis)", body: "Research on palpating skin tumors with a robotic hand equipped with tactile sensors. From the tumor position and shape measured by a camera, the system computes a two-finger pinch pose that brings the full sensor surface into contact with the tumor. A policy that corrects this pose was trained with reinforcement learning (PPO) in MuJoCo simulation and then used to control the real robot." },
    { title: "StartDash (five-finger hand)", body: "Research on a five-finger robotic hand that grasps objects using tactile feedback. A policy learned from human demonstrations through imitation learning initializes the reinforcement learning actor, and PPO on the real hand then improves the grasping motion." },
  ],
  productTitle: "Projects",
  products: [
    { title: "Pre-thesis project", body: "A drone program that follows construction machinery, using the position and angle of AR markers." },
    { title: "Portfolio", body: "This portfolio site, built with React and Next.js." },
    { title: "Gokumonkyo", body: "An anime-themed work for a university Arduino class. Arduino and Processing communicate over a serial port to run it." },
    { title: "Super Mario website", body: "A website I made in high school, with HTML, CSS, and jQuery." },
    { title: "Real-time face recognition", body: "Shows in real time how similar the camera image is to a registered image." },
    { title: "Physics club", body: "In my middle and high school physics club, I built a Rube Goldberg machine, a monkey-hunting physics experiment, a wire-maze game, and more." },
    { title: "Unity shooting game", body: "A first-person shooting game made in the lab." },
  ],
  profileAlt: "Photo of Takaki",
  greetingTitle: "Hello",
  greeting: [
    "Hi, I'm Takaki! Thank you for visiting.",
    "I'm a senior in Modern Mechanical Engineering at Waseda University, and I plan to start my master's at the University of Tokyo in April 2027.",
    "My bachelor's thesis is about a robotic hand that examines skin tumors by touch. I use reinforcement learning to teach it how to pinch the tumors it finds with a camera.",
    "I'm also an intern at a company that makes 3D body scanners, where my work ranges from test automation to analyzing scan data.",
    "In the future, I want to build technology that supports people, in robotics and beyond. I have plenty of curiosity, and I love getting things done!",
  ],
  hobbyTitle: "Hobbies",
  hobby: [
    "In my free time, I play badminton and guitar, and I like to travel.",
    "I often listen to King Gnu, BTS, and jazz pianists like Bill Evans and Bud Powell.",
  ],
};
