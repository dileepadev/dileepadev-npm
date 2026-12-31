/**
 * Return a friendly greeting.
 *
 * @param {string} [name='World'] - Name to greet.
 * @returns {string} Greeting message.
 */
export function greet(name: string = "World"): string {
  return `Hello, ${name}!`;
}

/**
 * User profile information.
 */
export const profile = {
  connect: [
    "I love meeting new people and sharing meaningful moments. Feel free to follow, leave a comment, or just say hello on any of the platforms below!",
    "Whether you have a question, an idea, or just want to reach out, I'd love to hear from you. Drop me a message anytime!",
  ],
  description: [
    "An engineer who designs systems and explains them to a room.",
    "My work runs across the stack, from agent architectures and LLM workflows to infrastructure, evaluation, and production interfaces. The challenges that interest me most are the ones that appear when AI moves beyond prototypes and into real-world use.",
    "I focus on making AI reliable, observable, and practical to operate. That means thinking beyond the model itself and working across system design, deployment, testing, and the interfaces that connect it with people.",
    "Beyond the code, I contribute through open source, technical writing, talks, workshops, and mentorship. I enjoy sharing what I learn and helping other engineers through the same challenges.",
  ],
  links: {
    email: "contact@dileepa.dev",
    facebook: "https://facebook.com/dileepadev",
    github: "https://github.com/dileepadev",
    instagram: "https://instagram.com/dileepadev",
    linkedin: "https://linkedin.com/in/dileepadev",
    website: "https://dileepa.dev",
    xtwitter: "https://twitter.com/dileepadev",
    youtube: "https://youtube.com/@dileepadev",
  },
  name: "Dileepa Bandara",
  tagline: "Building AI systems and the community around them.",
  title: "AI Engineer",
};

/**
 * Get the user's name.
 * @returns {string} The user's name.
 */
export function getName(): string {
  return profile.name;
}

/**
 * Get the user's about section.
 * @returns {string[]} Array of description paragraphs.
 */
export function getAbout(): string[] {
  return profile.description;
}

/**
 * Get the user's contact email.
 * @returns {string} The contact email.
 */
export function getContact(): string {
  return profile.links.email;
}

/**
 * Get the user's social media links.
 * @returns {Record<string, string>} Object containing social media links.
 */
export function getSocials(): Record<string, string> {
  return profile.links;
}

/**
 * Get the package version.
 * @returns {string} The package version.
 */
export function getVersion(): string {
  return "0.1.1";
}
