"use client"; 
// app/page.tsx (Next.js App Router) OR pages/index.tsx (Pages Router)
import Sidebar from "@/components/Sidebar";
import Reveal from "@/components/Reveal";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
   import { Phone, Mail, MapPin } from "lucide-react";
import Gallery from "@/components/Gallery";
import SplineViewer from "@/components/SplineViewer";
const imagesData = [
  { id: 1, src: "/brick1.webp", category: "Interior" },
  { id: 2, src: "/brick2.webp", category: "Exterior" },
  { id: 3, src: "/brick3.webp", category: "Interior" },
  { id: 4, src: "/brick4.png", category: "Exterior" },
  { id: 5, src: "/brick5.webp", category: "Interior" },
  { id: 6, src: "/brick6.webp", category: "Exterior" },
  { id: 7, src: "/brick7.webp", category: "Interior" },
  { id: 8, src: "/brick8.webp", category: "Exterior" },
  { id: 9, src: "/brick1.webp", category: "Interior" },
  { id: 10, src: "/brick5.webp", category: "Exterior" },
];
export default function HomePage() {
   const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(0);
  const sentence = "Beautify Your Home With Stranth";
const words = sentence.split(" ");
 // List of background images
  const images = [
    "/bg-home.jpeg",
    "/bg-home2.jpeg",
    "/bg-home3.jpeg",
    "/bg-home4.jpeg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); // changes every 4 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const imagesPerPage = 8; // 4 per row × 2 rows
  const filteredImages =
    category === "All"
      ? imagesData
      : imagesData.filter((img) => img.category === category);

  const totalPages = Math.ceil(filteredImages.length / imagesPerPage);

  const startIndex = currentPage * imagesPerPage;
  const visibleImages = filteredImages.slice(
    startIndex,
    startIndex + imagesPerPage
  );

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  return (<>       <div className="relative">
      {/* Background */}
      <SplineViewer />

    </div>
    </>
  );
}
