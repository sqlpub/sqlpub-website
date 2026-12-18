"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const notices = [
  {
    id: 1,
    text: "【公告】SQLPub MCP 上线，用自然语言查询数据库，查看接入指南",
    href: "/docs/mcp",
    external: false,
  },
  {
    id: 2,
    text: "【公告】PostgreSQL 共享实例上线，支持在线新购，默认启用 pgvector，详情点击查看",
    href: "/blog/postgresql-shared-instance",
    external: false,
  },
  {
    id: 3,
    text: "【公告】Serverless 按量计费价格调整：计算 0.1 元/CU/小时，免费流量 10GB/月，详情点击查看",
    href: "/blog/serverless-price-adjustment",
    external: false,
  },
  // {
  //   id: 5,
  //   text: "【风铃云】专业的云计算服务提供商，价格便宜实惠，欢迎大家体验。",
  //   href: "https://www.aeoliancloud.com",
  //   external: true,
  // },
  // {
  //   id: 4,
  //   text: "【察言观数】领先的企业级 AI 数据表格智能体平台，欢迎大家体验。",
  //   href: "https://www.asktable.com",
  //   external: true,
  // },
];

export const Notice = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (notices.length <= 1) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % notices.length);
        setIsAnimating(false);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentNotice = notices[currentIndex];

  return (
    <div className="relative w-full overflow-hidden border-b border-border bg-gradient-to-r from-primary/5 via-transparent to-primary/5">
      <div className="relative flex items-center justify-center py-2.5">
        {notices.length > 1 && (
          <div className="absolute left-4 flex items-center gap-1.5">
            {notices.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAnimating(true);
                  setTimeout(() => {
                    setCurrentIndex(index);
                    setIsAnimating(false);
                  }, 300);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-4 bg-gradient-to-r from-pink-500 to-blue-500"
                    : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`切换到通知 ${index + 1}`}
              />
            ))}
          </div>
        )}

        <Link
          href={currentNotice.href}
          {...(currentNotice.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className={`group flex items-center gap-2 px-12 text-center text-sm font-medium transition-all duration-300 ${
            isAnimating
              ? "translate-y-2 opacity-0"
              : "translate-y-0 opacity-100"
          }`}
        >
          <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
            {currentNotice.text}
          </span>
          <ChevronRight className="h-4 w-4 text-pink-500 transition-transform group-hover:translate-x-1" />
        </Link>

        {notices.length > 1 && (
          <div className="absolute right-4 text-xs text-muted-foreground">
            {currentIndex + 1} / {notices.length}
          </div>
        )}
      </div>
    </div>
  );
};
