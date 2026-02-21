import React from "react";
import { cn } from "../lib/utils";

export const Logo: React.FC<{ className?: string; iconOnly?: boolean }> = ({ className, iconOnly }) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative w-10 h-10 gradient-hero rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 overflow-hidden">
        {/* Abstract shapes to mimic the logo */}
        <div className="absolute top-0 right-0 w-6 h-6 bg-white/20 rounded-full -mr-2 -mt-2" />
        <div className="absolute bottom-0 left-0 w-4 h-4 bg-secondary/30 rounded-full -ml-1 -mb-1" />
        <div className="relative z-10 flex flex-col gap-1">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-white rounded-full" />
            <div className="w-2 h-2 bg-white rounded-full opacity-50" />
          </div>
          <div className="flex gap-1 ml-2">
            <div className="w-2 h-2 bg-white rounded-full opacity-70" />
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
      </div>
      {!iconOnly && (
        <div className="flex flex-col -space-y-1">
          <span className="text-xl font-black text-primary tracking-tighter">DataHub</span>
          <span className="text-[8px] font-black text-primary tracking-[0.4em] uppercase opacity-60">Africa</span>
        </div>
      )}
    </div>
  );
};
