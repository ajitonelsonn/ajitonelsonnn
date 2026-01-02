import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Calendar,
  Award,
  Briefcase,
  Code,
  Database,
  Brain,
  Cloud,
  Users,
  Star,
  ArrowUp,
  Facebook,
  Youtube,
  Instagram,
  Image as ImageIcon,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Landmark,
  HandIcon,
} from "lucide-react";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      const sections = [
        "home",
        "about",
        "skills",
        "experience",
        "projects",
        "certificates",
        "volunteer",
        "contact",
        "gallery",
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }

      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Gallery data
  const galleryImages = [
    {
      id: 44,
      src: "/pimage/44.jpeg",
      title: "Sharing My Tech Journey at UNTL 🇹🇱",
      description:
        "Shared my journey in tech and AI with students at the Tomada Posse & Friendship event at UNTL.",
      category: "Professional",
    },
    {
      id: 43_6,
      src: "/pimage/43_6.jpg",
      title: "Visit to Gyeongbokgung Palace, Seoul 🇰🇷",
      description:
        "This picture was taken at Gyeongbokgung Palace (경복궁) in Seoul, South Korea, during our visit to this beautiful and historic landmark.",
      category: "Travel",
    },
    {
      id: 43_5,
      src: "/pimage/43_5.jpg",
      title: "Selfie at N Seoul Tower 🇰🇷",
      description:
        "This selfie was taken at N Seoul Tower during our trip to explore the area. Beautiful views, great memories, and an unforgettable experience in Seoul!",
      category: "Travel",
    },
    {
      id: 43_4,
      src: "/pimage/43_4.jpg",
      title: "Final Day with DCN Team – A Moment of Gratitude 🇰🇷",
      description:
        "This photo was taken on the last day of the Digital Education for Digital Transformation: Shaping the Future of Learning and Innovation event. We had a wonderful time with the DCN team who organized the event, and as a token of appreciation, we presented a traditional gift from Timor-Leste called TAIS. A special moment captured with great people!",
      category: "Professional",
    },
    {
      id: 43_3,
      src: "/pimage/43_3.jpg",
      title: "Street Food Adventure at Gwangjang Market 🇰🇷",
      description:
        "This picture was taken at Gwangjang Market, 88 Changgyeonggung-ro, Jongno District, Seoul, South Korea. We went there to explore and try some delicious street food — a fun and tasty experience!",
      category: "Travel",
    },
    {
      id: 43_2,
      src: "/pimage/43_2.jpg",
      title: "Exploring South Korea with Fellow Participants 🇰🇷",
      description:
        "Went out with other participants from the Digital Education for Digital Transformation: Shaping the Future of Learning and Innovation event to explore local food and visit some amazing places in South Korea. Great memories and new friendships!",
      category: "Travel",
    },
    {
      id: 43_1,
      src: "/pimage/43_1.jpg",
      title: "Meeting with Hee S. Yoon – Microsoft Korea 🇰🇷",
      description:
        "Had the great opportunity to take a photo with Hee S. Yoon, Government Affairs Director at Microsoft, Republic of Korea, during the Digital Education for Digital Transformation: Shaping the Future of Learning and Innovation event held on June 15–17, 2025, in Seoul. Truly an inspiring moment!",
      category: "Professional",
    },
    {
      id: 43,
      src: "/pimage/43.jpg",
      title: "Digital Education for Digital Transformation Forum 🇰🇷",
      description:
        "Participated in an international forum in Seoul on AI, blockchain, and digital education, organized by DCN Global and funded by the U.S. Department of State.",
      category: "Professional",
    },
    {
      id: 42_3,
      src: "/pimage/42_3.jpg",
      title: "Photo at Petronas Twin Towers, Malaysia 🇲🇾",
      description:
        "Took this picture at the iconic Petronas Twin Towers in Kuala Lumpur, Malaysia. A stunning landmark and an unforgettable experience!",
      category: "Travel",
    },
    {
      id: 42_2,
      src: "/pimage/42_2.png",
      title: "Interview with Lafaek News – Talking About AI and Innovation 🇹🇱",
      description:
        "Grateful for the chance to be interviewed by Lafaek News! I shared my journey in joining the Global AI Agents League competition, explained what AI is, and introduced my project TL Digital Waste Monitoring Network — how it works and how it helps address real-world problems in Timor-Leste.",
      category: "Media",
    },
    {
      id: 42,
      src: "/pimage/42.jpg",
      title: "Interview with GMN TV – AI Project Feature 🇹🇱",
      description:
        "Had the opportunity to be interviewed by GMN TV about my project, TL Digital Waste Monitoring Network, which uses AI to help tackle waste management challenges in Timor-Leste. Grateful to share this innovation with a wider audience!",
      category: "Media",
    },
    {
      id: 42_1,
      src: "/pimage/42_1.png",
      title: "Interview with ANTIL Media – Sharing My AI Journey 🇹🇱",
      description:
        "I had the opportunity to be interviewed by ANTIL Media, where I talked about AI and shared my experience of becoming a 3rd place in the Global AI Agents League competition. It was a great moment to reflect on the journey and inspire others interested in technology and innovation.",
      category: "Media",
    },
    {
      id: 41,
      src: "/pimage/41.jpg",
      title: "Farewell at Dili International Airport 🇹🇱",
      description:
        "This picture was taken at Dili International Airport when Marfilho and I accompanied our friend Migi as he traveled to Australia for work and study. Wishing him all the best on this exciting journey!",
      category: "Personal",
    },
    {
      id: 40_3,
      src: "/pimage/40_3.jpeg",
      title: "Grateful for Official Recognition from SECOMS 🇹🇱",
      description:
        "🙏 A big thanks to SECOMS (Secretary of State for Social Communication, Timor-Leste) for the official congratulations and support! I’m deeply honored to receive recognition from Mr. Expedito Dias Ximenes for achieving 3rd place in the Global AI Agents League Hackathon. This encouragement means a lot as we continue advancing AI innovation for Timor-Leste. 🇹🇱",
      category: "Achievement",
    },
    {
      id: 40_2,
      src: "/pimage/40_2.jpeg",
      title: "Empowering Viettel Timor Staff with AI 🇹🇱",
      description:
        "Just finished presenting “AI Tools for Telemor Staff” to my colleagues! I truly believe in the power of sharing knowledge, and I’m excited to introduce AI tools that can transform the way we work and boost our team’s productivity.",
      category: "Professional",
    },
    {
      id: 40_1,
      src: "/pimage/40_1.jpg",
      title: "3rd Place at Global AI Agents League Hackathon 🌐",
      description:
        "Proud to win 3rd place at the Global AI Agents League hackathon, competing with 1400+ participants worldwide! My project, TL Digital Waste Monitoring Network, built for Timor-Leste, uses decentralized multi-agent AI, geospatial clustering, and a mobile-friendly stack to help communities track and visualize waste patterns in low-connectivity areas.",
      category: "Achievement",
    },
    {
      id: 40,
      src: "/pimage/40.jpg",
      title: "Dinner with Best Friends at Cristo Rey, Dili 🇹🇱",
      description:
        "Met my best friends Migi and Fidel for dinner at Cristo Rey, Dili. We had a great time sharing thoughts about the future and technology.",
      category: "Personal",
    },
    {
      id: 39,
      src: "/pimage/39.jpg",
      title: "Awarded for Innovation at Viettel Timor 🇹🇱",
      description:
        "Received a certificate and prize from the CEO of Viettel Timor in recognition of my innovation contributions to the company. Honored and motivated to keep pushing forward!",
      category: "Achievement",
    },
    {
      id: 38,
      src: "/pimage/38.jpg",
      title: "Proud to Be a Finalist at Lokahi Healthcare Hackathon 🌐",
      description:
        "For the first time, our team LAFAEKAI was selected as one of the Top 6 finalists at the prestigious Lokahi Healthcare Accelerator Hackathon, competing against 135 teams and 3,348 participants worldwide!",
      category: "Achievement",
    },
    {
      id: 37,
      src: "/pimage/37.jpg",
      title: "Honored to Receive Awards from Viettel Timor 🇹🇱",
      description:
        "I’m grateful to receive the Certificate of Innovation and the Certificate of Achievement from Telemor for my work on Pentaho Server deployment and contributions as a good employee. Proud to be part of this great team!",
      category: "Achievement",
    },
    {
      id: 36,
      src: "/pimage/36.jpg",
      title: "Runner-up – November Coding Challenge (StackUp) 🌐",
      description:
        "I was the second winner (runner-up) in the November coding challenge on the StackUp platform with my project, an X-ray analysis platform using the LLM model LLaMA from Meta. Proud to keep pushing the limits!",
      category: "Achievement",
    },
    {
      id: 35_1,
      src: "/pimage/35_1.jpg",
      title: "Sharing Experience at UNTL Hera Seminar 🇹🇱",
      description:
        "This picture was taken at UNTL Hera during a seminar I attended. I was grateful for the opportunity to share my experience with students and participants. A meaningful and inspiring moment!",
      category: "Professional",
    },
    {
      id: 35,
      src: "/pimage/35.jpg",
      title: "First Winner – October Coding Challenge (StackUp) 🌐",
      description:
        "I won first place in the October coding challenge on the StackUp platform! I participated with my project called “Plant Identifier,” which uses LLaMA. A small challenge but a big step forward!",
      category: "Achievement",
    },
    {
      id: 34,
      src: "/pimage/34.jpg",
      title: "Snorkeling in Atauro, Dili 🇹🇱",
      description:
        "Enjoying snorkeling in Atauro, Dili with my girlfriend — beautiful waters and unforgettable moments together.",
      category: "Personal",
    },
    {
      id: 33,
      src: "/pimage/33.jpg",
      title: "My Quiet Coding and Study Space at Home in Dili 🇹🇱",
      description:
        "My personal space at home in Dili is perfect for coding and studying. It’s quiet, comfortable, and helps me focus on my work and learning.",
      category: "Work",
    },
    {
      id: 32_1,
      src: "/pimage/32_1.jpeg",
      title: "Meeting Former President Avo Lú-Olo at Bali Airport 🇮🇩",
      description:
        "This picture was taken at Bali International Airport while I was waiting at the gate to return to Timor-Leste. I had the honor of meeting the 6th President of Timor-Leste (2017–2022), Avo Lú-Olo. When I saw him, I kindly asked for a photo together — a truly memorable moment!",
      category: "Personal",
    },
    {
      id: 32,
      src: "/pimage/32.jpg",
      title: "At Viettel Global Office, Landmark 72 Hanoi 🇻🇳",
      description:
        "Took this picture at the Viettel Global office located in Landmark 72, Hanoi. Proud to be part of this vibrant workplace!",
      category: "Work",
    },
    {
      id: 31,
      src: "/pimage/31.jpg",
      title: "First Interview at Viettel HQ 🇻🇳",
      description:
        "My first interview with Viettel Media at the Viettel Headquarters office. An exciting step in my career journey!",
      category: "Media",
    },
    {
      id: 30,
      src: "/pimage/30.jpg",
      title: "Shopping at Aldo Store, Hanoi 🇻🇳",
      description:
        "Bought a bag at the Aldo Store while in Hanoi, Vietnam. A great find!",
      category: "Personal",
    },
    {
      id: 29,
      src: "/pimage/29.jpg",
      title: "Dinner at Viettel Academy 🇻🇳",
      description:
        "Sharing a lovely dinner together with the team at Viettel Academy. Great food and even better company!",
      category: "Personal",
    },
    {
      id: 28,
      src: "/pimage/28.jpg",
      title: "Another Dance Moment with Viettel Global 🇻🇳",
      description:
        "Enjoying another fun dance with the Viettel Global team in Vietnam. Great times and great vibes!",
      category: "Personal",
    },
    {
      id: 27_1,
      src: "/pimage/27_1.jpg",
      title: "Group Photo at Viettel Global Office – Landmark 72 🇻🇳",
      description:
        "This picture was taken at the Viettel Global office in Landmark 72, Hanoi. We had the honor of taking a group photo with the CEO of Viettel Global, along with staff members from Viettel Global and other Viettel telecommunication companies from around the world. A truly international and memorable moment!",
      category: "Professional",
    },
    {
      id: 27,
      src: "/pimage/27.jpg",
      title: "First Dance at Viettel Global, Vietnam 🇻🇳",
      description:
        "My first time joining a dance event in Vietnam with Viettel Global. Such a fun and unforgettable experience!",
      category: "Personal",
    },
    {
      id: 26_1,
      src: "/pimage/26_1.jpeg",
      title: "IT Division Getaway at Vua Thanh Thuy Resort 🇻🇳",
      description:
        "This picture was taken at Vua Thanh Thuy Resort (Phu Tho), where our IT Division team from Viettel HQ went for a fun team party and relaxing time at the villa. Great memories with amazing colleagues!",
      category: "Personal",
    },
    {
      id: 26,
      src: "/pimage/26.jpg",
      title: "Big Data Team at Viettel Headquarters, Hanoi 🇻🇳",
      description:
        "With my Big Data team, taking a photo in front of the Viettel Headquarters in Hanoi, Vietnam. Proud to be part of this amazing team!",
      category: "Professional",
    },
    {
      id: 25,
      src: "/pimage/25.jpg",
      title: "First Haircut in Hanoi 🇻🇳",
      description:
        "My first time cutting my hair in Hanoi, Vietnam — a small but memorable moment during my stay abroad!",
      category: "Personal",
    },
    {
      id: 24,
      src: "/pimage/24.jpg",
      title: "Exploring Ha Long Bay, Vietnam 🇻🇳",
      description:
        "This photo was taken during my trip to Ha Long Bay with other staff from our company. We explored the beautiful bay by boat — an amazing experience!",
      category: "Travel",
    },
    {
      id: 23,
      src: "/pimage/23.jpg",
      title: "Viettel World Cup at Viettel Academy 🇻🇳",
      description:
        "This picture was taken while I participated in the Viettel World Cup event at Viettel Academy in Hanoi, Vietnam. A memorable experience with great colleagues!",
      category: "Personal",
    },
    {
      id: 22_1,
      src: "/pimage/22_1.jpeg",
      title: "Opening Ceremony – Global Mobility Program 🇻🇳",
      description:
        "Attended the opening ceremony of the Global Mobility Program (Viettel Secondment Program) and had the honor of taking a photo with the President of Viettel. This picture was taken at Viettel Headquarters in Hanoi, Vietnam — a proud and memorable moment!",
      category: "Professional",
    },
    {
      id: 22,
      src: "/pimage/22.jpg",
      title: "Big Data Engineer Training in Vietnam (2023) 🇻🇳",
      description:
        "I was honored to be selected by my company, Viettel Timor, to study and work in Vietnam as part of a 6-month Big Data Engineer training program in Hanoi. A valuable opportunity to grow professionally and gain international experience.",
      category: "Professional",
    },
    {
      id: 21,
      src: "/pimage/21.jpg",
      title: "Dinner with ABC Timor-Leste 🇹🇱",
      description:
        "Enjoyed a wonderful dinner together with the ABC Timor-Leste team. Great food, great company, and great memories!",
      category: "Personal",
    },
    {
      id: 20,
      src: "/pimage/20.jpg",
      title: "Catch-up at Burger King, Kolmera 🇹🇱",
      description:
        "This picture was taken at Burger King Kolmera, Timor-Leste, during a meet-up with my friends Fidel and Miguel. We had a great time sharing our experiences and stories together.",
      category: "Work",
    },
    {
      id: 19,
      src: "/pimage/19.jpg",
      title: "First Job in a Telecom Company – Telemor (Viettel Timor) 🇹🇱",
      description:
        "My first time working in a major telecommunications company in Timor-Leste, Telemor (Viettel Timor), as an IT Staff. A great step forward in my career and learning journey.",
      category: "Professional",
    },
    {
      id: 18,
      src: "/pimage/18.jpg",
      title: "At Soekarno-Hatta International Airport – 2022 🇮🇩",
      description:
        "This picture was taken at Soekarno-Hatta International Airport in Jakarta, Indonesia, when I traveled there to apply for my UK visa. Unfortunately, the visa was refused for some reason—but it was still a meaningful experience.",
      category: "Travel",
    },
    {
      id: 17,
      src: "/pimage/17.jpg",
      title: "Final Project Presentation – UNTL (October 2020) 🇹🇱",
      description:
        "This photo was taken after I finished presenting my final project for my undergraduate degree in the Information Department at UNTL. I was very happy because the presentation went well, and my project—focused on AI—was a great success.",
      category: "Education",
    },
    {
      id: 16,
      src: "/pimage/16.jpg",
      title: "Transit at Incheon Airport, South Korea 🇰🇷",
      description:
        "This photo was taken at Incheon Airport in South Korea while we were waiting for a long transit. To pass the time, we decided to take a picture inside the airport.",
      category: "Travel",
    },
    {
      id: 15,
      src: "/pimage/15.jpg",
      title:
        "Certificate of Completion – Gifu University Short-Term Stay Program 🇯🇵",
      description:
        "Received a certificate from Gifu University after completing a 3-month Short-Term Stay Program in the laboratory of Sensei Hidekazu Fukai, from December 2019 to March 2020. During the program, I learned about AI, machine learning, deep learning, and more. Grateful for this valuable experience!",
      category: "Achievement",
    },
    {
      id: 14,
      src: "/pimage/14.jpg",
      title: "Visit to Kegon-ji Temple, Gifu 🇯🇵",
      description:
        "Had the chance to visit Kegon-ji Temple (谷汲山華厳寺) in Gifu, Japan — a peaceful and beautiful place full of history and culture.",
      category: "Travel",
    },
    {
      id: 13,
      src: "/pimage/13.jpg",
      title: "First Sushi Experience in Japan 🇯🇵",
      description:
        "My first time eating sushi in Japan, shared with my Sensei Hidejazu Fukai in Gifu. A memorable and delicious experience!",
      category: "Personal",
    },
    {
      id: 12,
      src: "/pimage/12.jpg",
      title: "Selected for Short-Term Stay Program in Japan 🇯🇵",
      description:
        "I was selected for a 3-month internship through the Short-Term Stay Program at Gifu University. This picture was taken during my time there, an incredible experience of learning and growth.",
      category: "Education",
    },
    {
      id: 11,
      src: "/pimage/11.jpg",
      title: "OGFICE Scholarship Award – 2019 🇹🇱",
      description:
        "Honored to receive the Osaka Gas Foundation of International Cultural Exchange (OGFICE) Scholarship in 2019 at UNTL. Grateful for the support and recognition of my academic journey.",
      category: "Achievement",
    },
    {
      id: 10,
      src: "/pimage/10.jpg",
      title: "Futsal Moments in Jakarta 🇮🇩",
      description:
        "Playing futsal with friends from Timor-Leste at The Sultan Hotel & Residence Jakarta — great energy and unforgettable teamwork!",
      category: "Personal",
    },
    {
      id: 9,
      src: "/pimage/9.jpg",
      title: "Basketball Moments in Jakarta 🇮🇩",
      description:
        "Playing basketball at The Sultan Hotel & Residence Jakarta was such a great experience. I also had the chance to meet many friends from Timor-Leste — unforgettable moments!",
      category: "Personal",
    },
    {
      id: 8_1,
      src: "/pimage/8_1.jpg",
      title: "Photo at Monas, Jakarta 🇮🇩",
      description:
        "Took this picture at Monas (National Monument) in Jakarta, Indonesia. A great spot to explore the history and culture of the country!",
      category: "Travel",
    },
    {
      id: 8,
      src: "/pimage/8.jpg",
      title: "My First Achievement – CCNA Certificate (2018) 🇮🇩",
      description: (
        <>
          In 2018, I received my first achievement — the CCNA certificate from
          Course-Net Jakarta, Indonesia. I’m very happy and proud of this
          milestone!{" "}
          <a
            href="https://www.youtube.com/watch?v=-CnE3xAC6AM"
            target="_blank"
            rel="noopener noreferrer"
          >
            <b>Watch the full video on Youtube</b>
          </a>
          .
        </>
      ),

      category: "Achievement",
    },
    {
      id: 7,
      src: "/pimage/7.jpg",
      title: "First Time Abroad – Bali, Indonesia 🇮🇩",
      description:
        "My first time traveling abroad and flying on a plane. This photo was taken during my trip to Bali, Indonesia. An unforgettable experience!",
      category: "Travel",
    },
    {
      id: 6,
      src: "/pimage/6.jpg",
      title: "Mini Seminar (2018) 🇹🇱",
      description:
        "We gave a mini seminar to welcome our new juniors and introduce them to multimedia. We shared basic knowledge about video editing, design, and audio to help them get started.",
      category: "Education",
    },
    {
      id: 5,
      src: "/pimage/5.jpg",
      title: "Attend a seminar (2018) 🇹🇱",
      description:
        "Attending an inspiring seminar at Fundação Oriente in Timor-Leste, where our teacher—who studied in Japan—presented an innovative AI project. Grateful for the opportunity to learn from global experiences brought home to shape the future of technology in our country.",
      category: "Education",
    },
    {
      id: 4,
      src: "/pimage/4.jpg",
      title: "Second time game competition (2018) 🇹🇱",
      description: "But at that time we lost too",
      category: "Personal",
    },
    {
      id: 3,
      src: "/pimage/3.jpg",
      title: "First Game Competition (2017) 🇹🇱",
      description:
        "The first time I participated in the Arena of Valor game competition, I lost because I was not a professional gamer and until now",
      category: "Personal",
    },
    {
      id: 2,
      src: "/pimage/2.jpg",
      title: "Find courses in the IT field 🇹🇱",
      description:
        "This was my first time looking for an IT course in Dili, but I didn't end up taking the course because it was too expensive.",
      category: "Education",
    },
    {
      id: 1,
      src: "/pimage/1.jpg",
      title: "UNTL (2016) 🇹🇱",
      description: "Just entered university in 2016",
      category: "Education",
    },
  ];

  const categories = [
    "All",
    "Professional",
    "Work",
    "Achievement",
    "Travel",
    "Education",
    "Culture",
    "Personal",
    "Media",
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1
      );
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (selectedImage !== null) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedImage]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                AjitoNelson
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {[
                  "home",
                  "about",
                  "skills",
                  "experience",
                  "projects",
                  "certificates",
                  "volunteer",
                  "contact",
                  "gallery",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 text-sm font-medium transition-all duration-200 capitalize ${
                      activeSection === item
                        ? "text-blue-600 border-b-2 border-blue-600"
                        : "text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-300"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                "home",
                "about",
                "skills",
                "experience",
                "projects",
                "certificates",
                "volunteer",
                "contact",
                "gallery",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md w-full text-left capitalize"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Hi, I'm{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    Ajito Nelson
                  </span>
                </h1>
                <h2 className="text-2xl lg:text-3xl font-semibold text-gray-700">
                  Data Engineer | ML & AI Enthusiast
                </h2>
                <p className="text-lg text-gray-600 max-w-lg">
                  Specializing in designing scalable data pipelines, optimizing
                  data platforms, and transforming complex datasets into
                  actionable insights.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-105"
                >
                  Get In Touch
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200"
                >
                  View My Work
                </button>
              </div>

              <div className="flex space-x-4">
                <a
                  href="https://linkedin.com/in/ajitonelson"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <Linkedin className="w-6 h-6 text-blue-600" />
                </a>
                <a
                  href="https://github.com/ajitonelsonn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <Github className="w-6 h-6 text-gray-800" />
                </a>
                <a
                  href="https://www.facebook.com/kharu.kharu89/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <Facebook className="w-6 h-6 text-blue-500" />
                </a>
                <a
                  href="https://www.youtube.com/@anotilkharu59"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <Youtube className="w-6 h-6 text-red-500" />
                </a>
                <a
                  href="https://instagram.com/kharu89_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <Instagram className="w-6 h-6 text-pink-500" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">3+</div>
                  <div className="text-sm text-gray-600">Years in Big Data</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">50+</div>
                  <div className="text-sm text-gray-600">Data Pipelines</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">5+</div>
                  <div className="text-sm text-gray-600">Certifications</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative mx-auto w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-4 bg-white rounded-full shadow-2xl overflow-hidden">
                  <img
                    src="image.jpg"
                    alt="Ajito Nelson"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors animate-bounce"
          >
            <span className="text-sm mb-2">Scroll Down</span>
            <ChevronDown size={20} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn more about my background and expertise
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative mx-auto w-80 h-80">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl opacity-20 transform rotate-6"></div>
                <div className="absolute inset-0 bg-white rounded-2xl shadow-xl overflow-hidden">
                  <img
                    src="https://github.com/ajitonelsonn/ajitonelsonn.github.io/blob/main/ajito.jpg?raw=true"
                    alt="About Ajito Nelson"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900">
                Data Engineer | ML & AI Enthusiast
              </h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Hello! I'm Ajito Nelson, an IT Specialist (Big Data) with a
                  passion for Artificial Intelligence and Machine Learning. As a
                  native Tetum speaker, I bring a unique perspective to
                  Timor-Leste's growing tech ecosystem.
                </p>
                <p>
                  Currently, I work at Viettel Timor (TELEMOR), specializing in
                  designing scalable data pipelines, optimizing the Viettel Data
                  Platform, and transforming complex datasets into actionable
                  insights.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Database className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Big Data Engineering
                    </h4>
                    <p className="text-sm text-gray-600">
                      Building and optimizing data infrastructure
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <Brain className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      AI & Machine Learning
                    </h4>
                    <p className="text-sm text-gray-600">
                      Developing intelligent solutions
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Customer Analysis
                    </h4>
                    <p className="text-sm text-gray-600">
                      Understanding user preferences through data
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Code className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Dashboard Development
                    </h4>
                    <p className="text-sm text-gray-600">
                      Enhancing decision-making with insights
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-200"
              >
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Technical Skills
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              My expertise and technical competencies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillCard
              icon={<Database className="w-8 h-8" />}
              title="Data Engineering & Big Data"
              skills={[
                "Apache Hadoop",
                "Apache Spark",
                "Apache Hive",
                "Apache Kafka",
                "Apache Airflow",
                "Apache NiFi",
                "Pentaho PDI",
                "ETL/ELT",
                "Data Warehousing",
              ]}
              color="blue"
            />
            <SkillCard
              icon={<Brain className="w-8 h-8" />}
              title="AI & Development"
              skills={[
                "Python",
                "TensorFlow",
                "OpenAI",
                "LLMs",
                "Gemini",
                "LLMA",
                "SQL",
                "Bash Shell",
                "Next.js",
                "FastAPI",
                "Flutter",
              ]}
              color="teal"
            />
            <SkillCard
              icon={<Cloud className="w-8 h-8" />}
              title="Cloud & Tools"
              skills={[
                "AWS",
                "Git",
                "Tableau",
                "Looker Studio",
                "Hardware Troubleshooting",
                "Networking",
              ]}
              color="purple"
            />
            <SkillCard
              icon={<Users className="w-8 h-8" />}
              title="Languages"
              skills={[
                "Tetum (Native)",
                "English (Professional)",
                "Indonesian (Limited)",
                "Portuguese (Elementary)",
              ]}
              color="orange"
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Work Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              My professional journey and achievements
            </p>
          </div>

          <div className="space-y-8">
            <ExperienceCard
              date="Feb 2025 - Present"
              title="IT Specialist, in charge of Big Data"
              company="Viettel Timor (TELEMOR)"
              location="Dili, Timor-Leste 🇹🇱"
              description="As a Big Data Engineer at Viettel Timor (TELEMOR), I specialize in the maintenance and optimization of the Viettel Data Platform."
              highlights={[
                "Utilizing tools such as Hadoop, Spark, Nifi, Pentaho Community Edition, Apache Airflow, Git, and Hive for efficient ETL processes",
                "Spearheading the creation of comprehensive report dashboards using Tableau, facilitating data-driven decision-making across departments",
                "Collaborating closely with stakeholders to understand their needs and design intuitive dashboards",
                "Developing automation scripts to streamline report deployment processes",
              ]}
            />
            <ExperienceCard
              date="June 2025 - June 2025"
              title="Participant – Digital Education for Digital Transformation Forum"
              company="DCN Global"
              location="Seoul, South Korea 🇰🇷"
              description="Selected to participate in an international forum exploring the integration of AI, blockchain, and cybersecurity in education and workforce development."
              highlights={[
                "Selected to participate in an international forum exploring the integration of AI, blockchain, and cybersecurity in education and workforce development",
                "Gained hands-on experience in using digital tools for modern learning environments",
                "Collaborated with global educators, policymakers, and industry experts on strategies for digital education",
                "Forum organized by World Learning and DCN Global, funded by the U.S. Department of State",
              ]}
            />
            <ExperienceCard
              date="Oct 2022 - Jan 2025"
              title="IT Staff, in charge of Big Data"
              company="Viettel Timor (TELEMOR)"
              location="Dili, Timor-Leste 🇹🇱"
              description="Created reports tailored to specific departmental needs, analyzing customer behavior, monitoring system performance, and tracking key performance indicators."
            />
            <ExperienceCard
              date="May 2023 - Nov 2023"
              title="Big Data Engineer (Internship)"
              company="Viettel Group"
              location="Hanoi, Vietnam 🇻🇳"
              highlights={[
                "Mastered the Viettel Data Platform and its maintenance procedures",
                "Acquired proficiency in Hadoop, Spark, Nifi, Pentaho, Airflow, Git, and Hive",
                "Collaborated remotely with Timor-Leste office on report creation",
              ]}
            />
            <ExperienceCard
              date="Mar 2022 - Sep 2022"
              title="IT Staff"
              company="Viettel Timor (TELEMOR)"
              location="Dili, Timor-Leste 🇹🇱"
              highlights={[
                "Troubleshooting errors on the Telemor Website and other systems",
                "Collaborated with partners to develop chatbots across multiple platforms",
                "Utilized SQL to query data for department reports",
              ]}
            />
            <ExperienceCard
              date="Jul 2021 - Aug 2021"
              title="Enumerator"
              company="National Institute Of Statistics Timor-Leste"
              location="Lospalos, Timor-Leste 🇹🇱"
              highlights={[
                "Participated in The Socio-Economic Impact Assessment Program of COVID-19 in Timor-Leste 2.0 (SEIA2.0), a partnership between UNDP and the National Institute Of Statistics Timor-Leste.",
              ]}
            />
            <ExperienceCard
              date="Dec 2019 - Mar 2020"
              title="Short-Term Stay Program (Internship)"
              company="Gifu University"
              location="Gifu, Japan 🇯🇵"
              highlights={[
                "Studied Machine Learning, Deep Learning, and Image Processing",
                "Conducted research for undergraduate final project",
                "Engaged in hands-on experiments and literature reviews",
              ]}
            />
            <ExperienceCard
              date="Jul 2019 - Aug 2019"
              title="Information Technology Staff (Internship)"
              company="Instituto Politécnico Betano - IPB"
              location="Same, Timor-Leste 🇹🇱"
              highlights={[
                "Studied Machine Learning, Deep Learning, and Image Processing",
                "Conducted research for undergraduate final project",
                "Engaged in hands-on experiments and literature reviews",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore my recent work and key achievements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              image="https://github.com/ajitonelsonn/TLWasteR/blob/main/assets/TL_Waste_Dashboard.png?raw=true"
              title="TL Digital Waste Monitoring Network"
              description="The TL Digital Waste Monitoring Network is a comprehensive AI-powered system and winner of the Fetch.ai AI Agent Trailblazer Prize, addressing Timor-Leste's waste management challenges through a network of intelligent agents."
              tags={[
                "Fetch.ai Agentverse platform",
                "ASI-1 Mini",
                "Next.js",
                "Python",
                "Flutter",
              ]}
              liveUrl="https://www.linkedin.com/posts/fetch-ai-innovation-lab_techspace-technology-systems-activity-7320521785198759936-thZv/"
            />
            <ProjectCard
              image="https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/003/309/370/datas/gallery.jpg"
              title="MedGraph Navigator"
              description="MedGraph Navigator is a cutting-edge healthcare analytics platform built on ArangoDB's powerful graph capabilities."
              tags={["ArangoDB", "LLMA 3.2", "Next.js", "Python"]}
              liveUrl="https://devpost.com/software/medgraph-navigator"
            />
            <ProjectCard
              image="https://github.com/ajitonelsonn/LafeAINet/raw/main/app.png"
              title="LafeAINet"
              description="A comprehensive network monitoring platform designed to address connectivity challenges in Timor-Leste, transforming social media complaints into structured data."
              tags={["LLMA 3", "Next.js", "Tidb", "GIS"]}
              liveUrl="https://lablab.ai/event/ai-for-connectivity-hackathon-building-resilient-networks/lafaek-ai/lafeainet"
              githubUrl="https://github.com/ajitonelsonn/LafeAINet"
            />
            <ProjectCard
              image="https://i.postimg.cc/d03bZv3F/Screenshot-2025-07-03-at-13-23-32.png"
              title="Pentaho Server"
              description="Enterprise-level deployment of Pentaho Server for automated report distribution and data integration workflows."
              tags={["PDI Server", "ETL", "ELT"]}
              liveUrl="https://www.linkedin.com/posts/ajitonelson_telecommunications-innovation-professionalachievement-activity-7283374387880177664-1Rtm/"
            />
            <ProjectCard
              image="https://i.postimg.cc/gj3FcDJ6/Screenshot-2025-07-03-at-13-24-59.png"
              title="Chronic Disease Risk Predictor"
              description="AI-powered healthcare analytics platform for predicting chronic disease risks and providing personalized medical recommendations."
              tags={["LLMA 3.2", "Streamlit", "XGBoost", "Random Forest"]}
              githubUrl="https://github.com/ajitonelsonn/chronic_disease_predictor"
            />
            <ProjectCard
              image="https://github.com/ajitonelsonn/plant-identifier/raw/main/public/demo.png"
              title="Plant Identifier"
              description="AI-powered web application that identifies plants from images using LLMA 3.2 model, providing plant identification and care tips."
              tags={["LLMA 3.2", "Next.js", "PostgreSQL"]}
              githubUrl="https://github.com/ajitonelsonn/plant-identifier"
            />
            <ProjectCard
              image="https://github.com/ajitonelsonn/personal-x-ray/raw/main/screenshots/project.gif"
              title="X-ray Analysis Portal"
              description="A modern web application for AI-powered X-ray image analysis using the LLAMA 3.2 Vision Model."
              tags={["LLMA 3.2", "Next.js", "Vision AI"]}
              githubUrl="https://github.com/ajitonelsonn/personal-x-ray"
            />
            <ProjectCard
              image="https://github.com/ajitonelsonn/Lkwiz-YT/raw/main/imagen/falcon_cert.jpeg"
              title="Lkwiz-YT-Lafaek QUIZ YouTube"
              description="An interactive platform designed to help users better understand and retain information from YouTube videos. Our solution combines quizzes and chat functionalities powered by advanced AI technology to create a fun and educational experience."
              tags={["Falcon 180B", "Python", "Streamlit"]}
              githubUrl="https://github.com/ajitonelsonn/Lkwiz-YT"
            />
            <ProjectCard
              image="https://github.com/ajitonelsonn/TELE_Feedback/raw/main/screenshots/sentiment_trend.png"
              title="TELE Feedback"
              description="A chatbot designed for telecommunications companies in Timor-Leste. This project allows users to provide feedback and interact with an AI chatbot. It integrates sentiment analysis to gauge the tone of customer feedback and stores the data for further analysis, helping the company better understand customer sentiment."
              tags={["LLMA", "Huggingface", "Python", "Gradio"]}
              githubUrl="https://github.com/ajitonelsonn/TELE_Feedback"
            />
            <ProjectCard
              image="https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/002/906/378/datas/gallery.jpg"
              title="Crocodilec"
              description="An intelligent chatbot designed to provide fast and accurate information about the Constitution of the Democratic Republic of Timor-Leste. Using pdf data from timor-leste.gov.tl, Crocodilec allows users to ask specific questions about constitutional articles and receive clear and concise answers."
              tags={["Vertex AI", "Cloud.Google", "Vertex-AI-Agent"]}
              githubUrl="https://devpost.com/software/crocodilec"
            />
            <ProjectCard
              image="https://github.com/ajitonelsonn/Gender-Classification-Base-on-Face-Using-Image-Processing-and-Machine-Learning-Techniques/blob/main/final%20exam.jpg?raw=true"
              title="Final Project - 2020"
              description="Gender Classification Base on Face Using Image Processing and Machine Learning Techniques."
              tags={[
                "Machine Learning",
                "Artificial Intelligence (AI)",
                "Image Processing",
                "Python Research",
                "OpenCV",
              ]}
              githubUrl="https://www.linkedin.com/in/ajitonelson/details/projects/"
            />
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Certifications
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional credentials and achievements
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <CertificateCard
              title="My Credly Badges"
              issuer="Credly"
              date="Since 2024"
              url="https://www.credly.com/users/ajitonelson"
            />
            <CertificateCard
              title="My Certificates I Posted on LinkedIn"
              issuer="All"
              date="Since 2019"
              url="https://www.linkedin.com/in/ajitonelson/details/certifications/"
            />
            <CertificateCard
              title="Google Cloud Skills"
              issuer="Google"
              date="Since 2024"
              url="https://www.cloudskillsboost.google/public_profiles/d4eb9f89-0ae8-4165-99d0-1ff70c775237"
            />
          </div>
        </div>
      </section>

      {/* Volunteer Section */}
      <section
        id="volunteer"
        className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Volunteer Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Giving back to the community
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  Data Cleaning of Christian and Islamic Names
                </h3>
                <p className="text-blue-100">United Nations Volunteers</p>
              </div>
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-gray-600">May 2024</span>
                </div>
                <p className="text-gray-700 mb-6">
                  Contributed to the Sisaali Translation project as an Online
                  Volunteer with Sissala Heritage Foundation, supporting the
                  Sustainable Development Goals by volunteering 5 hours per week
                  for 2 weeks.
                </p>
                <a
                  href="https://bit.ly/unvsisaala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Certificate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Let's discuss how we can work together
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ContactCard
              icon={<MapPin className="w-6 h-6" />}
              title="Location"
              content="Dili, Timor-Leste"
            />
            <ContactCard
              icon={<Linkedin className="w-6 h-6" />}
              title="LinkedIn"
              content="Ajito Nelson Lucio da Costa"
              url="https://www.linkedin.com/in/ajitonelson"
            />
            <ContactCard
              icon={<Github className="w-6 h-6" />}
              title="GitHub"
              content="ajitonelsonn"
              url="https://github.com/ajitonelsonn"
            />
            <ContactCard
              icon={<Facebook className="w-6 h-6" />}
              title="Facebook"
              content="Ajito Nelson L. d'Costa"
              url="https://www.facebook.com/kharu.kharu89/"
            />
            <ContactCard
              icon={<Youtube className="w-6 h-6" />}
              title="YouTube"
              content="Anotil Kharu"
              url="https://www.youtube.com/@anotilkharu59"
            />
            <ContactCard
              icon={<Youtube className="w-6 h-6" />}
              title="YouTube"
              content="Ajito Nelson"
              url="https://www.youtube.com/@ajitonelson8"
            />
            <ContactCard
              icon={<Instagram className="w-6 h-6" />}
              title="Instagram"
              content="kharu89_
"
              url="https://instagram.com/kharu89_"
            />
            <ContactCard
              icon={<X className="w-6 h-6" />}
              title="X"
              content="ajitonelson"
              url="https://x.com/ajitonelson"
            />
            <ContactCard
              icon={<HandIcon className="w-6 h-6" />}
              title="LabLabAI"
              content="ajito_nelson529"
              url="https://lablab.ai/u/@ajito_nelson529"
            />
            <ContactCard
              icon={<HandIcon className="w-6 h-6" />}
              title="Devpost"
              content="ajitonelson"
              url="https://devpost.com/ajitonelson"
            />
            <ContactCard
              icon={<HandIcon className="w-6 h-6" />}
              title="Kaggle"
              content="ajito89"
              url="https://www.kaggle.com/ajito89"
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Life Gallery
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Capturing moments from my journey - professional achievements,
              adventures, and memorable experiences
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <GalleryCard
                key={image.id}
                image={image}
                index={index}
                onClick={() => openLightbox(index)}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">
                No images found in this category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-200"
            >
              <X size={24} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-200"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-200"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {filteredImages[selectedImage].title}
                  </h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full">
                    {filteredImages[selectedImage].category}
                  </span>
                </div>
                <p className="text-gray-600">
                  {filteredImages[selectedImage].description}
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  {selectedImage + 1} of {filteredImages.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                AjitoNelson
              </h3>
              <p className="text-gray-400 mb-6">
                Data Engineer | ML & AI Enthusiast based in Timor-Leste.
                Specializing in building scalable data pipelines and AI-powered
                solutions.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://linkedin.com/in/ajitonelson"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/ajitonelsonn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/kharu.kharu89/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded-lg hover:bg-blue-500 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {[
                  "About",
                  "Skills",
                  "Experience",
                  "Projects",
                  "Gallery",
                  "Contact",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">GitHub Activity</h4>
              <div className="bg-gray-800 rounded-lg p-4 mb-4">
                <img
                  src="https://ghchart.rshah.org/0070f3/ajitonelsonn"
                  alt="GitHub Contributions"
                  className="w-full rounded"
                />
              </div>

              {/* Flag Counter Section */}
              <div className="bg-gray-800 rounded-lg p-4">
                <h5 className="text-sm font-medium mb-2 text-gray-300">
                  Visitors
                </h5>
                <div className="flex justify-center">
                  <a
                    href="https://info.flagcounter.com/Jng3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <img
                      src="https://s01.flagcounter.com/count2/Jng3/bg_FFFFFF/txt_000000/border_CCCCCC/columns_8/maxflags_20/viewers_0/labels_0/pageviews_0/flags_0/percent_0/"
                      alt="Flag Counter"
                      className="rounded border-0"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2025 Ajito Nelson. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 z-50"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}

// Gallery Card Component
function GalleryCard({
  image,
  index,
  onClick,
}: {
  image: {
    id: number;
    src: string;
    title: string;
    description: string;
    category: string;
  };
  index: number;
  onClick: () => void;
}) {
  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ZoomIn className="w-8 h-8 text-white" />
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 rounded-full">
            {image.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
          {image.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2">
          {image.description}
        </p>
      </div>
    </div>
  );
}

// Skill Card Component
function SkillCard({
  icon,
  title,
  skills,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  skills: string[];
  color: string;
}) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    teal: "from-teal-500 to-teal-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-2">
      <div
        className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${
          colorClasses[color as keyof typeof colorClasses]
        } text-white mb-4`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-2">
        {skills.map((skill, index) => (
          <div key={index} className="flex items-center text-sm text-gray-600">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

// Experience Card Component
function ExperienceCard({
  date,
  title,
  company,
  location,
  description,
  highlights,
}: {
  date: string;
  title: string;
  company: string;
  location: string;
  description?: string;
  highlights?: string[];
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-200">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-blue-600 font-medium">{company}</p>
          {location && (
            <p className="text-gray-500 text-sm mt-1 flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {location}
            </p>
          )}
        </div>
        <div className="flex items-center text-gray-500 mt-2 md:mt-0">
          <Calendar className="w-4 h-4 mr-2" />
          <span className="text-sm">{date}</span>
        </div>
      </div>
      {description && <p className="text-gray-600 mb-4">{description}</p>}
      {highlights && (
        <ul className="space-y-2">
          {highlights.map((highlight, index) => (
            <li key={index} className="flex items-start text-gray-600">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
              <span className="text-sm">{highlight}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Project Card Component
function ProjectCard({
  image,
  title,
  description,
  tags,
  liveUrl,
  githubUrl,
}: {
  image: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200 transform hover:-translate-y-2">
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
          <div className="flex space-x-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full text-gray-800 hover:bg-gray-100 transition-colors"
              >
                <ExternalLink size={20} />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full text-gray-800 hover:bg-gray-100 transition-colors"
              >
                <Github size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Certificate Card Component
function CertificateCard({
  title,
  issuer,
  date,
  url,
}: {
  title: string;
  issuer: string;
  date: string;
  url: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-2">
      <div className="text-center mb-6">
        <div className="inline-flex p-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-2xl mb-4">
          <Award size={32} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-1">{issuer}</p>
        <p className="text-gray-500 text-sm">{date}</p>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-200 flex items-center justify-center"
      >
        <ExternalLink className="w-4 h-4 mr-2" />
        View Certificate
      </a>
    </div>
  );
}

// Contact Card Component
function ContactCard({
  icon,
  title,
  content,
  url,
}: {
  icon: React.ReactNode;
  title: string;
  content: string;
  url?: string;
}) {
  const CardContent = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-2">
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-xl">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-gray-600 text-sm">{content}</p>
        </div>
      </div>
    </div>
  );

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="block">
        <CardContent />
      </a>
    );
  }

  return <CardContent />;
}

export default App;
