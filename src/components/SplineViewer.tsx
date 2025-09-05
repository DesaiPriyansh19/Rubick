"use client"; // ✅ important in Next.js

import Spline from "@splinetool/react-spline";

export default function SplineViewer() {
  return (
    <div className="w-full h-[500px]"> 
      <Spline scene="https://prod.spline.design/NOOrjDND9gWQnfLD/scene.splinecode" />
    </div>
  );
}
