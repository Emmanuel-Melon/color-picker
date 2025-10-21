"use client";
import { useState, useRef } from 'react';
import PreviewTabs from "@/components/preview-tab";
import { Navbar } from "@/components/navbar";
import Cover from "@/components/cover";
import { TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ColorPicker } from "@/components/color-picker";
import { renderCoverToCanvas, downloadCanvas } from '@/lib/render-cover';

type CoverType = 'blog' | 'book';

interface CoverContent {
  title: string;
  subtitle?: string;
  excerpt?: string;
  author?: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<CoverType>('blog');
  const [colors, setColors] = useState({
    primary: '#4F46E5',
    secondary: '#10B981',
    background: '#FFFFFF',
    text: '#1F2937'
  });

  const blogCoverRef = useRef<HTMLDivElement>(null);
  const bookCoverRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    try {
      const currentContent = content[activeTab];
      const canvas = renderCoverToCanvas({
        title: currentContent.title,
        subtitle: activeTab === 'blog' ? currentContent.excerpt || '' : currentContent.subtitle || '',
        bgColor: colors.background,
        textColor: colors.text,
        type: activeTab
      });
      
      downloadCanvas(canvas, `${activeTab}-cover`);
    } catch (error) {
      console.error('Error generating image:', error);
    }
  };

  const [content, setContent] = useState<Record<CoverType, CoverContent>>({
    blog: {
      title: 'Amazing Blog Post',
      excerpt: 'Discover the latest trends in web development and design with our in-depth guide to modern frameworks and tools.',
      author: 'John Doe'
    },
    book: {
      title: 'The Art of Design',
      subtitle: 'A Journey Through Creative Thinking',
      author: 'Jane Smith'
    }
  });

  const handleContentChange = (type: CoverType, field: keyof CoverContent, value: string) => {
    setContent(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Pane */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Cover Editor</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="cover-type">Cover Type</Label>
                <select
                  id="cover-type"
                  value={activeTab}
                  onChange={(e) => setActiveTab(e.target.value as CoverType)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="blog">Blog Cover</option>
                  <option value="book">Book Cover</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={content[activeTab].title}
                  onChange={(e) => handleContentChange(activeTab, 'title', e.target.value)}
                  placeholder="Enter title"
                />
              </div>

              {activeTab === 'book' && (
                <div className="space-y-2">
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={content[activeTab].subtitle || ''}
                    onChange={(e) => handleContentChange(activeTab, 'subtitle', e.target.value)}
                    placeholder="Enter subtitle"
                  />
                </div>
              )}

              {activeTab === 'blog' && (
                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <textarea
                    id="excerpt"
                    value={content[activeTab].excerpt || ''}
                    onChange={(e) => handleContentChange(activeTab, 'excerpt', e.target.value)}
                    placeholder="Enter excerpt"
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="author">Author</Label>
                <Input
                  id="author"
                  value={content[activeTab].author || ''}
                  onChange={(e) => handleContentChange(activeTab, 'author', e.target.value)}
                  placeholder="Author name"
                />
              </div>

              <ColorPicker
                label="Background Color"
                value={colors.background}
                onChange={(value) => setColors(prev => ({ ...prev, background: value }))}
              />

              <ColorPicker
                label="Text Color"
                value={colors.text}
                onChange={(value) => setColors(prev => ({ ...prev, text: value }))}
              />
            </CardContent>
          </Card>

          {/* Preview Pane */}
          <div className="sticky top-8 h-fit">
            <PreviewTabs 
              activeTab={activeTab}
              onTabChange={(tab) => setActiveTab(tab as CoverType)}
              onDownload={handleDownload}
            >
              <TabsContent value="blog">
                <div ref={blogCoverRef}>
                  <Cover
                    variant="blog"
                    title={content.blog.title}
                    excerpt={content.blog.excerpt}
                    author={content.blog.author}
                    bgColor={colors.background}
                    textColor={colors.text}
                    className="h-[500px] w-full flex items-center justify-center p-8"
                  />
                </div>
              </TabsContent>
              <TabsContent value="book">
                <div ref={bookCoverRef}>
                  <Cover
                    variant="book"
                    title={content.book.title}
                    subtitle={content.book.subtitle}
                    author={content.book.author}
                    bgColor={colors.background}
                    textColor={colors.text}
                    className="h-[500px] w-full flex items-center justify-center p-8"
                  />
                </div>
              </TabsContent>
            </PreviewTabs>
          </div>
        </div>
      </main>
    </div>
  );
}
