export const featuredCourses = [
  {
    title: "Learn basic JavaScript from start for beginner",
    price: "Free",
    rating: 5,
    reviews: 20,
    students: 31,
    instructor: "Mark Anthem",
  },
  {
    title: "Advanced React Development Course",
    price: "Free",
    rating: 5,
    reviews: 15,
    students: 25,
    instructor: "Sarah Johnson",
  },
  {
    title: "Python for Data Science",
    price: "Free",
    rating: 5,
    reviews: 30,
    students: 45,
    instructor: "David Chen",
  },
];

export const upcomingEvents = [
  {
    title: "Campus clean workshop",
    date: "2 December 2018",
    time: "10:00 Am - 3:00 Pm",
    location: "RC Auditorium",
  },
  {
    title: "Tech Summit",
    date: "2 December 2018",
    time: "10:00 Am - 3:00 Pm",
    location: "RC Auditorium",
  },
  {
    title: "Environment conference",
    date: "2 December 2018",
    time: "10:00 Am - 3:00 Pm",
    location: "RC Auditorium",
  },
];

export const facilities = [
  {
    title: "Global Certificate",
    desc: "Gravida nibh vel velit auctor aliquetn auci elit cons solliazcitudirem sem quibibendum sem nibhutis.",
  },
  {
    title: "Alumni Support",
    desc: "Gravida nibh vel velit auctor aliquetn auci elit cons solliazcitudirem sem quibibendum sem nibhutis.",
  },
  {
    title: "Books & Library",
    desc: "Gravida nibh vel velit auctor aliquetn auci elit cons solliazcitudirem sem quibibendum sem nibhutis.",
  },
];

export const testimonial = [
  {
    name: "Rubina Helen",
    role: "BSc, Engineering",
    quote:
      "Aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet sem nibh id elit sollicitudirem",
  },
  {
    name: "John Smith",
    role: "MBA, Business",
    quote:
      "Aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet sem nibh id elit sollicitudirem",
  },
  {
    name: "Sarah Johnson",
    role: "PhD, Computer Science",
    quote:
      "Aliquetn sollicitudirem quibibendum auci elit cons equat ipsutis sem nibh id elit. Duis sed odio sit amet sem nibh id elit sollicitudirem",
  },
];

export const instructors = [
  {
    name: "Mark Allen",
    slug: "mark-allen",
    role: "Vice Chancellor",
    image: "/placeholder-user.jpg",
    bio: "Mark Allen is the Vice Chancellor with 20+ years of experience in education leadership.",
  },
  {
    name: "David Card",
    slug: "david-card",
    role: "Pro Chancellor",
    image: "/placeholder-user.jpg",
    bio: "David Card is a Pro Chancellor and expert in curriculum development.",
  },
  {
    name: "Rebeka Alig",
    slug: "rebeka-alig",
    role: "Pro Chancellor",
    image: "/placeholder-user.jpg",
    bio: "Rebeka Alig specializes in student engagement and support.",
  },
  {
    name: "Hanna Bein",
    slug: "hanna-bein",
    role: "Aerobics Head",
    image: "/placeholder-user.jpg",
    bio: "Hanna Bein leads the aerobics department and wellness programs.",
  },
];

export const teacherDetails: Record<
  string,
  { about: string; courses: string[] }
> = {
  "mark-allen": {
    about:
      "Mark Allen has led the institution to new heights with his innovative vision.",
    courses: ["Leadership 101", "Modern Education Trends"],
  },
  "david-card": {
    about: "David Card has designed award-winning curricula for STEM programs.",
    courses: ["STEM Curriculum Design", "Data Science Basics"],
  },
  "rebeka-alig": {
    about: "Rebeka Alig is passionate about student success and engagement.",
    courses: ["Student Engagement", "Support Strategies"],
  },
  "hanna-bein": {
    about: "Hanna Bein promotes health and wellness through aerobics.",
    courses: ["Aerobics for Beginners", "Wellness Programs"],
  },
};

export const blogPosts = [
  {
    title: "How to Succeed in Online Learning",
    slug: "how-to-succeed-in-online-learning",
    author: "Sarah Johnson",
    date: "2025-09-01",
    image: "/placeholder.jpg",
    excerpt: "Tips and strategies for making the most of your online courses.",
    content:
      "<p>Online learning offers flexibility and convenience. To succeed, set a schedule, stay organized, and participate actively in discussions.</p>",
    categories: ["Online Learning", "Productivity"],
    views: 1234,
  },
  {
    title: "The Future of EdTech",
    slug: "the-future-of-edtech",
    author: "Mark Allen",
    date: "2025-08-15",
    image: "/placeholder.jpg",
    excerpt: "A look at emerging trends in educational technology.",
    content:
      "<p>EdTech is rapidly evolving with AI, VR, and personalized learning. Stay ahead by embracing new tools and methodologies.</p>",
    categories: ["EdTech"],
    views: 980,
  },
  {
    title: "Balancing Work and Study",
    slug: "balancing-work-and-study",
    author: "David Card",
    date: "2025-07-30",
    image: "/placeholder.jpg",
    excerpt: "How to manage your time effectively as a working student.",
    content:
      "<p>Time management is key. Prioritize tasks, use planners, and communicate with instructors for support.</p>",
    categories: ["Productivity"],
    views: 765,
  },
];
