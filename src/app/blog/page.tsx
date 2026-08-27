import React from 'react';
import Link from 'next/link';
import { BLOG_POSTS } from '@/data/blogData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <Badge variant="cyan">Technical Writing</Badge>
        <h1 className="text-3xl font-extrabold text-slate-100 mt-2">ML Engineering Blog</h1>
        <p className="text-sm text-slate-400 mt-1">Deep dives into zero-copy feature stores, vLLM speculative decoding, and streaming drift monitoring.</p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <Card key={post.slug} hoverEffect className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="purple">{post.category}</Badge>
                <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{post.readTimeMinutes} min read</span>
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-100 hover:text-cyan-400 transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-sans">{post.excerpt}</p>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-300">{post.author.name}</span>
              </div>
              <Link href={`/blog/${post.slug}`}>
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Read Article
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
