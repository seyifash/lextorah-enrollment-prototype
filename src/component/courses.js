const COURSES = [
  {
    id: "react",
    title: "React for Beginners",
    instructor: "Aisha Bello",
    tutor: "Aisha Bello",
    price: "₦35,000",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=0a24a1e6f5f9b8d2e4f1b3a6",
    category: "tech",
    duration: "4 weeks",
    type: "Online",
    subjects: [
      "Introduction to React",
      "Components & Props",
      "State & Lifecycle",
      "Hooks & Context",
      "Routing & API Integration"
    ],
    reviews: [
      { name: "Amina O.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/women/65.jpg", text: "Great pace and very clear explanations." },
      { name: "Chinedu K.", rating: 5, avatar: "https://randomuser.me/api/portraits/men/32.jpg", text: "Helped me get my first React job task-ready." },
    ],
  },
  {
    id: "python",
    title: "Python: From Zero to Hero",
    instructor: "Tunde Ade",
    tutor: "Tunde Ade",
    price: "₦30,000",
    img: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=2c0b9c4d6a164b5f1e9b6c3a",
    category: "tech",
    duration: "6 weeks",
    type: "Online",
    subjects: [
      "Python Basics",
      "Data Structures",
      "Object-Oriented Programming",
      "Modules & Packages",
      "Final Project"
    ],
    reviews: [
      { name: "Ngozi M.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/women/44.jpg", text: "Practical exercises were the highlight." },
      { name: "Ifeanyi A.", rating: 4, avatar: "https://randomuser.me/api/portraits/men/45.jpg", text: "Clear instructor, loved the projects." },
    ],
  },
  {
    id: "uiux",
    title: "UI / UX Design Essentials",
    instructor: "Chioma Ibe",
    tutor: "Chioma Ibe",
    price: "₦40,000",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=6a8c8f9a1a7a8b3f5c4e2d1f",
    category: "design",
    duration: "5 weeks",
    type: "Online",
    subjects: [
      "Design Principles",
      "Wireframing",
      "Prototyping",
      "User Testing",
      "Final Project"
    ],
    reviews: [
      { name: "Kemi O.", rating: 5, avatar: "https://randomuser.me/api/portraits/women/50.jpg", text: "Design fundamentals explained in a practical way." },
      { name: "Samuel L.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/men/56.jpg", text: "Loved the prototyping sessions." },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Masterclass",
    instructor: "Bola Ajayi",
    tutor: "Bola Ajayi",
    price: "₦28,000",
    img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f7d3d9c6f4e1b2a3c9f3a1b",
    category: "business",
    duration: "4 weeks",
    type: "Online",
    subjects: [
      "SEO Basics",
      "Social Media Marketing",
      "Email Marketing",
      "Paid Ads Strategies",
      "Analytics & Reporting"
    ],
    reviews: [
      { name: "Aisha R.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/women/12.jpg", text: "Actionable marketing tactics I could use right away." },
      { name: "Daniel S.", rating: 4, avatar: "https://randomuser.me/api/portraits/men/28.jpg", text: "Good mix of strategy and hands-on." },
    ],
  },
  {
    id: "excel",
    title: "Excel for Professionals",
    instructor: "Adebayo Musa",
    tutor: "Adebayo Musa",
    price: "₦18,000",
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1f3b2a4c5e6d7f8a",
    category: "business",
    duration: "3 weeks",
    type: "Online",
    subjects: [
      "Excel Basics",
      "Formulas & Functions",
      "Pivot Tables",
      "Charts & Graphs",
      "Data Analysis Techniques"
    ],
    reviews: [
      { name: "Linda P.", rating: 4, avatar: "https://randomuser.me/api/portraits/women/22.jpg", text: "Saved me hours at work." },
      { name: "Chukwudi B.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/men/74.jpg", text: "Practical and clearly explained." },
    ],
  },
  {
    id: "ielts",
    title: "IELTS Master Prep",
    instructor: "Fatima Yusuf",
    tutor: "Fatima Yusuf",
    price: "₦45,000",
    img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=f4d4f8b1",
    category: "english",
    duration: "8 weeks",
    type: "Online",
    subjects: [
      "Listening Skills",
      "Reading Skills",
      "Writing Skills",
      "Speaking Skills",
      "Practice Tests"
    ],
    reviews: [
      { name: "Musa H.", rating: 5, avatar: "https://randomuser.me/api/portraits/men/40.jpg", text: "My band score improved after this course." },
      { name: "Rasheedat O.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/women/33.jpg", text: "Excellent practice tests." },
    ],
  },
  {
    id: "data",
    title: "Data Analysis with SQL",
    instructor: "Ike Nwosu",
    tutor: "Ike Nwosu",
    price: "₦32,000",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=4f6a7c8",
    category: "tech",
    duration: "5 weeks",
    type: "Online",
    subjects: [
      "SQL Basics",
      "Queries & Joins",
      "Data Aggregation",
      "Subqueries & Indexes",
      "Project: Reporting"
    ],
    reviews: [
      { name: "Femi A.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/men/61.jpg", text: "Great SQL exercises." },
      { name: "Grace O.", rating: 4, avatar: "https://randomuser.me/api/portraits/women/68.jpg", text: "Well-structured modules." },
    ],
  },
  {
    id: "public-speaking",
    title: "Public Speaking & Confidence",
    instructor: "Kemi O.",
    tutor: "Kemi O.",
    price: "₦22,000",
    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=7b3a2c",
    category: "soft",
    duration: "4 weeks",
    type: "Online",
    subjects: [
      "Overcoming Stage Fright",
      "Voice Modulation",
      "Body Language",
      "Speech Structuring",
      "Practice Sessions"
    ],
    reviews: [
      { name: "Helen U.", rating: 4.5, avatar: "https://randomuser.me/api/portraits/women/21.jpg", text: "Highly practical and encouraging." },
      { name: "Ibrahim T.", rating: 4, avatar: "https://randomuser.me/api/portraits/men/88.jpg", text: "Good exercises for confidence." },
    ],
  }
];
export default COURSES
