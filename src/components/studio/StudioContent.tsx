"use client";

import Header from "@/components/layout/Header";

export default function StudioContent() {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Pristine White Studio Canvas with Transparent Header */}
      <Header alwaysTransparent={true} />
    </div>
  );
}
