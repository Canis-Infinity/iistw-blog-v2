// src\app\page.tsx

'use client';

import Link from 'next/link';
import {
  FaGithub,
  FaImage,
  FaCode,
  FaRocket,
  FaPalette,
  FaChartLine,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
}) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="p-8 transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-xl"
  >
    <div className="mb-4 text-3xl text-blue-600">{icon}</div>
    <h3 className="mb-3 text-xl font-bold text-gray-800">{title}</h3>
    <p className="leading-relaxed text-gray-600">{description}</p>
  </motion.div>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-linear-to-r from-blue-100 to-blue-50 opacity-90" />
        </div>
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="relative pt-16 pb-20 lg:pt-24 lg:pb-28">
            <div className="text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-7xl"
              >
                <span className="block">Turn Your GitHub Repo</span>
                <span className="block text-blue-600">
                  Into a Beautiful Blog
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-3xl mx-auto mt-6 text-xl text-gray-600 lg:mx-0"
              >
                A modern, feature-rich blogging platform that transforms your
                Markdown files into an elegant blog. Built with Next.js 14,
                Tailwind CSS, and the power of GitHub.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col justify-center gap-4 mt-10 sm:flex-row lg:justify-start"
              >
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-colors duration-300 bg-blue-600 border border-transparent shadow-lg rounded-xl hover:bg-blue-700 hover:shadow-xl"
                >
                  View Demo Blog
                </Link>
                <a
                  href="https://github.com/Dicklesworthstone/nextjs-github-markdown-blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-blue-600 transition-colors duration-300 bg-white border-2 border-blue-600 rounded-xl hover:bg-blue-50"
                >
                  <FaGithub className="mr-2" />
                  View on GitHub
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900">
              Everything You Need for a Modern Blog
            </h2>
            <p className="text-xl text-gray-600">
              Built with the latest technologies and best practices, our
              blogging platform provides everything you need to create and
              maintain a professional blog.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<FaGithub />}
              title="GitHub-Powered CMS"
              description="Use GitHub as your content management system. Write posts in Markdown, manage them with Git, and leverage version control."
            />
            <FeatureCard
              icon={<FaRocket />}
              title="Lightning Fast"
              description="Built with Next.js 14 and optimized for performance. Your blog loads instantly and ranks high in Core Web Vitals."
            />
            <FeatureCard
              icon={<FaPalette />}
              title="Beautiful Design"
              description="Professionally designed components and layouts that look great out of the box, powered by Tailwind CSS."
            />
            <FeatureCard
              icon={<FaCode />}
              title="Developer Friendly"
              description="Clean code, TypeScript support, and extensive documentation make it easy to customize and extend."
            />
            <FeatureCard
              icon={<FaChartLine />}
              title="SEO Optimized"
              description="Built-in SEO best practices, meta tags, and structured data to help your content rank better."
            />
            <FeatureCard
              icon={<FaImage />}
              title="Rich Media Support"
              description="Support for images, code snippets, embeds, and more. All optimized for fast loading and great UX."
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-linear-to-r from-blue-600 to-blue-700">
        <div className="max-w-3xl px-4 py-16 mx-auto text-center sm:py-20 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-4xl font-extrabold text-white">
            Ready to Start Your Blog?
          </h2>
          <p className="mb-10 text-xl text-blue-100">
            Transform your GitHub Markdown files into a beautiful, modern blog
            in minutes.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-blue-600 transition-colors duration-300 bg-white border border-transparent rounded-xl hover:bg-blue-50"
            >
              View Demo Blog
            </Link>
            <a
              href="https://github.com/Dicklesworthstone/nextjs-github-markdown-blog/blob/main/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-colors duration-300 border-2 border-white rounded-xl hover:bg-blue-500"
            >
              Read the Docs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
