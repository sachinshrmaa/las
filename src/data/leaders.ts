/**
 * Leadership messages. Replace `photo` with a path in /public (e.g.
 * "/people/founder.jpg") and update the names and messages when available.
 */
export type Leader = {
  id: string;
  role: string;
  name: string;
  photo: string | null;
  excerpt: string;
  message: string[];
};

export const founder: Leader = {
  id: "founders-message",
  role: "Founder",
  name: "Founder's Name",
  photo: null,
  excerpt:
    "No child should be limited by where they are born or what they can afford.",
  message: [
    "I grew up in this village and knew first-hand how hard it was to find good education from a rural background. Little Angel was started so that the children of Nandok would not have to leave home to learn.",
    "Our promise to every family has always been the same: quality English-medium education that is affordable, disciplined and full of care. Many of our students are the first in their families to reach a Senior Secondary classroom, and that is our proudest achievement.",
    "May this school always remain a place where every child is welcomed, believed in and prepared for life.",
  ],
};

export const principal: Leader = {
  id: "principals-message",
  role: "Principal",
  name: "Principal's Name",
  photo: null,
  excerpt:
    "We aim to build confidence, character and clarity of thought in every learner.",
  message: [
    "Welcome to Little Angel Senior Secondary School. Our teachers work closely with each child, combining strong academics with the values of respect, responsibility and hard work.",
    "From the foundational years to the board classes, we focus on understanding rather than rote learning, and on giving students the guidance they need to choose their path with confidence.",
    "I invite parents to stay closely connected with the school. Together we can help every child reach their full potential.",
  ],
};
