import classroomImg from "@/assets/gallery-classroom.jpg";
import labImg from "@/assets/gallery-lab.jpg";
import culturalImg from "@/assets/gallery-cultural.jpg";
import sportsImg from "@/assets/gallery-sports.jpg";
import libraryImg from "@/assets/gallery-library.jpg";
import campusImg from "@/assets/gallery-campus.jpg";

export const facilities = [
  {
    id: "classrooms",
    title: "Classrooms",
    img: classroomImg,
    text: "Spacious, well-ventilated classrooms with good natural light, comfortable seating and teaching aids that support interactive learning.",
    points: ["Well-lit and ventilated rooms", "Age-appropriate furniture", "Display boards for student work"],
  },
  {
    id: "labs",
    title: "Composite Labs",
    img: labImg,
    text: "Science laboratories for Physics, Chemistry and Biology, along with a computer lab, where students learn by doing.",
    points: ["Physics, Chemistry and Biology practicals", "Computer lab with internet access", "Safety equipment and trained lab staff"],
  },
  {
    id: "hall",
    title: "Multipurpose Hall",
    img: culturalImg,
    text: "A large hall used for assemblies, cultural programmes, examinations, workshops and indoor activities.",
    points: ["Morning assemblies and celebrations", "Cultural and co-curricular events", "Parent meetings and workshops"],
  },
  {
    id: "playground",
    title: "Playground",
    img: sportsImg,
    text: "An open playground for outdoor games, athletics, physical education and the annual sports meet.",
    points: ["Football, volleyball and athletics", "Daily physical education periods", "Annual sports meet"],
  },
  {
    id: "library",
    title: "Library",
    img: libraryImg,
    text: "A quiet library with textbooks, reference books, story books and magazines to build a habit of reading.",
    points: ["Reference and reading sections", "Weekly library periods", "Books for every age group"],
  },
  {
    id: "hostel",
    title: "Hostel",
    img: campusImg,
    text: "Separate, supervised hostel facilities for boys and girls, offering a safe and disciplined home away from home.",
    points: ["Resident wardens and round-the-clock care", "Nutritious meals", "Supervised study hours"],
  },
];
