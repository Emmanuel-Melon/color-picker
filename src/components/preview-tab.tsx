"use client";

import { Download, BookOpen, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toPng } from 'html-to-image';

interface PreviewTabsProps {
  activeTab: 'blog' | 'book';
  onTabChange: (value: 'blog' | 'book') => void;
  onDownload: () => void;
  children: React.ReactNode;
}

export default function PreviewTabs({ 
  activeTab, 
  onTabChange, 
  onDownload,
  children 
}: PreviewTabsProps) {
  return (
    <Tabs 
      value={activeTab} 
      onValueChange={(value) => onTabChange(value as 'blog' | 'book')}
      className="w-full flex flex-col gap-4"
    >
      <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <TabsList className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <TabsTrigger 
            value="blog" 
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-foreground data-[state=active]:dark:bg-gray-700 px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            <span>Blog Cover</span>
          </TabsTrigger>
          <TabsTrigger 
            value="book"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-foreground data-[state=active]:dark:bg-gray-700 px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Book Cover</span>
          </TabsTrigger>
        </TabsList>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onDownload}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          <span className="text-sm">Export</span>
        </Button>
      </div>
      {children}
    </Tabs>
  );
}
