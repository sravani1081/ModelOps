'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { BLOG_POSTS } from '@/data/blogData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Clock, Calendar, User, Tag } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogPostDetail({ params }: PageProps) {
  const { slug } = use(params);
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/blog">
        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Blog
        </Button>
      </Link>

      <div className="space-y-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <Badge variant="cyan">{post.category}</Badge>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readTimeMinutes} min read</span>
          </span>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{post.publishedAt}</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">{post.title}</h1>

        <div className="flex items-center justify-between gap-3 pt-2">
          <div>
            <div className="text-xs font-bold text-slate-200">{post.author.name}</div>
            <div className="text-[11px] font-mono text-slate-500">{post.author.role}</div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert(`Article link for "${post.title}" copied to clipboard!`);
            }}
          >
            Share Article
          </Button>
        </div>
      </div>

      <Card className="p-6 text-slate-300 font-sans text-sm leading-relaxed space-y-4">
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
          {post.contentMarkdown}
        </div>
      </Card>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
        {post.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1">
            <Tag className="w-3 h-3 text-cyan-400" />
            <span>{tag}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
