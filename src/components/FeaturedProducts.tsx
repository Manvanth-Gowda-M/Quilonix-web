/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Star, 
  GitFork, 
  ExternalLink, 
  Calendar, 
  Award, 
  AlertCircle, 
  RotateCcw, 
  Code2, 
  ArrowUpRight, 
  SlidersHorizontal,
  Search
} from 'lucide-react';
import { SOCIAL_LINKS } from '../types';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  pushed_at: string;
  license: {
    key: string;
    name: string;
    spdx_id: string;
    url: string;
  } | null;
}

interface CacheSchema {
  repos: GitHubRepo[];
  timestamp: number;
}

const CACHE_KEY = 'quilonix_github_repos_v1';
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes in milliseconds

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Go: '#00ADD8',
  Rust: '#dea584',
  'C++': '#f34b7d',
  C: '#555555',
  Java: '#b07219',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Ruby: '#701516',
  PHP: '#4F5D95',
};

function formatLastUpdated(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return 'today';
  } else if (diffDays === 1) {
    return 'yesterday';
  } else if (diffDays < 30) {
    return `${diffDays} days ago`;
  } else {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }
}

export default function FeaturedProducts() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'relevant' | 'stars' | 'activity'>('relevant');

  const fetchRepos = async (forceRefetch = false) => {
    setLoading(true);
    setError(null);

    // 1. Try Cache First
    if (!forceRefetch) {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed: CacheSchema = JSON.parse(cached);
          const isExpired = Date.now() - parsed.timestamp > CACHE_DURATION;
          if (!isExpired && parsed.repos && parsed.repos.length > 0) {
            setRepos(parsed.repos);
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.warn('Failed to parse local storage cache:', e);
      }
    }

    // 2. Fetch from Live GitHub API
    try {
      const response = await fetch('https://api.github.com/orgs/Quilonix/repos?type=public&per_page=100');
      
      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error('API Rate limit reached or forbidden access.');
        }
        throw new Error(`GitHub API returned status ${response.status}`);
      }
      
      const data: GitHubRepo[] = await response.json();
      
      if (!Array.isArray(data)) {
        throw new Error('Invalid response structure received from GitHub API.');
      }

      // Filter: Display only public repositories (already filtered by API but let's be double sure)
      const publicRepos = data.filter((repo: any) => !repo.private);

      // Save to Cache
      try {
        const cachePayload: CacheSchema = {
          repos: publicRepos,
          timestamp: Date.now()
        };
        localStorage.setItem(CACHE_KEY, JSON.stringify(cachePayload));
      } catch (cacheErr) {
        console.error('Failed to save repos to cache:', cacheErr);
      }

      setRepos(publicRepos);
    } catch (err: any) {
      console.error('Error fetching repositories:', err);
      
      // Fallback: Check if we have ANY expired cache to load rather than displaying failure
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed: CacheSchema = JSON.parse(cached);
          if (parsed.repos && parsed.repos.length > 0) {
            setRepos(parsed.repos);
            setError('Using cached repositories. Live sync failed.');
            setLoading(false);
            return;
          }
        }
      } catch (cacheFallbackErr) {
        console.error('Fallback cache retrieval failed:', cacheFallbackErr);
      }

      setError(err.message || 'Unable to load real-time repositories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  // Compute scoring for relevance sorting
  const getRepoScore = (repo: GitHubRepo) => {
    let score = 0;
    // Stars give strong priority
    score += (repo.stargazers_count || 0) * 150;
    // Forks indicate active community replication
    score += (repo.forks_count || 0) * 75;
    // Homepage URL indicates completeness
    if (repo.homepage) score += 50;
    // Topics tags indicate completeness
    if (repo.topics && repo.topics.length > 0) score += repo.topics.length * 10;
    
    // Recency bonus: last push date
    const lastPush = new Date(repo.pushed_at || repo.updated_at).getTime();
    const now = Date.now();
    const daysSincePush = (now - lastPush) / (1000 * 60 * 60 * 24);
    if (daysSincePush < 15) score += 100;
    else if (daysSincePush < 60) score += 50;
    else if (daysSincePush < 180) score += 20;

    return score;
  };

  // Get list of unique languages for filters
  const uniqueLanguages = React.useMemo(() => {
    const langs = new Set<string>();
    repos.forEach(repo => {
      if (repo.language) langs.add(repo.language);
    });
    return ['All', ...Array.from(langs)];
  }, [repos]);

  // Process sorting, filtering, and searching
  const processedRepos = React.useMemo(() => {
    let result = [...repos];

    // 1. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(repo => 
        repo.name.toLowerCase().includes(q) || 
        (repo.description && repo.description.toLowerCase().includes(q)) ||
        repo.topics.some(t => t.toLowerCase().includes(q))
      );
    }

    // 2. Language Filter
    if (selectedLanguage !== 'All') {
      result = result.filter(repo => repo.language === selectedLanguage);
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortBy === 'stars') {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      if (sortBy === 'activity') {
        const timeA = new Date(a.pushed_at || a.updated_at).getTime();
        const timeB = new Date(b.pushed_at || b.updated_at).getTime();
        return timeB - timeA;
      }
      // Default: 'relevant' (Composite rank score)
      return getRepoScore(b) - getRepoScore(a);
    });

    return result;
  }, [repos, searchQuery, selectedLanguage, sortBy]);

  return (
    <section 
      id="products" 
      className="py-24 md:py-32 bg-[#FAFAF8] relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
              03 // ENGINEERED ECOSYSTEM
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              Projects & Open Source
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="font-sans font-light text-base md:text-lg text-[#5F6368] max-w-xl">
              Real public repositories from our official GitHub workspace. We treat open source as a standard of architectural craft—uncompromised by filler code or dummy wrappers.
            </p>
          </div>
        </div>

        {/* Filters and Search Utility Panel */}
        <div className="bg-white rounded-2xl border border-black/5 p-4 md:p-6 mb-10 shadow-[0_10px_30px_rgba(0,0,0,0.015)]">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
            {/* Search Input */}
            <div className="relative flex-grow max-w-lg">
              <Search className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search repository names, descriptions or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/5 bg-[#FAFAF8] text-xs font-sans text-[#111111] placeholder:text-[#5F6368]/60 focus:outline-none focus:border-[#B58A4B]/40 transition-colors"
              />
            </div>

            {/* sorting and helper tags */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#5F6368]" />
                <span className="text-[10px] font-mono text-[#5F6368] uppercase font-bold">Sort:</span>
              </div>
              <div className="flex bg-[#FAFAF8] rounded-lg p-0.5 border border-black/5">
                {[
                  { key: 'relevant', label: 'Relevant' },
                  { key: 'stars', label: 'Stars' },
                  { key: 'activity', label: 'Activity' }
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => setSortBy(item.key as any)}
                    className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-md font-semibold transition-all ${
                      sortBy === item.key 
                        ? 'bg-white text-[#111111] shadow-sm' 
                        : 'text-[#5F6368] hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              
              <button 
                onClick={() => fetchRepos(true)}
                title="Force refresh data"
                className="p-2 bg-[#FAFAF8] border border-black/5 rounded-lg hover:border-[#B58A4B]/40 transition-colors group"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#5F6368] group-hover:rotate-45 transition-transform duration-300" />
              </button>
            </div>
          </div>

          {/* Languages Filter Scrollbar */}
          {uniqueLanguages.length > 2 && (
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-black/5 overflow-x-auto pb-1 scrollbar-hide">
              <span className="text-[10px] font-mono text-[#5F6368] uppercase font-bold shrink-0 mr-1">Language:</span>
              <div className="flex gap-2">
                {uniqueLanguages.map(lang => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`px-3 py-1 rounded-full text-[10px] font-sans font-medium transition-all shrink-0 ${
                      selectedLanguage === lang
                        ? 'bg-[#111111] text-white'
                        : 'bg-[#FAFAF8] text-[#5F6368] border border-black/5 hover:border-[#B58A4B]/20 hover:text-[#111111]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main State Showcase */}
        {loading ? (
          // SKELETON LOADERS
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((idx) => (
              <div 
                key={idx}
                className="bg-white/60 border border-black/5 rounded-3xl p-6 md:p-8 relative overflow-hidden min-h-[280px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-5 w-1/2 bg-black/5 rounded animate-pulse" />
                    <div className="h-5 w-16 bg-black/5 rounded-full animate-pulse" />
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="h-3.5 w-full bg-black/5 rounded animate-pulse" />
                    <div className="h-3.5 w-5/6 bg-black/5 rounded animate-pulse" />
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    <div className="h-5 w-12 bg-black/5 rounded-full animate-pulse" />
                    <div className="h-5 w-14 bg-black/5 rounded-full animate-pulse" />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-black/5 mt-6">
                  <div className="h-4 w-16 bg-black/5 rounded animate-pulse" />
                  <div className="h-8 w-24 bg-black/5 rounded-full animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : error && repos.length === 0 ? (
          // GRACEFUL ERROR FALLBACK - AUTHENTIC WARNING CARD
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-black/5 rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto shadow-md"
          >
            <div className="w-12 h-12 bg-[#B58A4B]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-6 h-6 text-[#B58A4B]" />
            </div>
            <h3 className="font-sans font-bold text-xl text-[#111111] mb-3">
              Authentic Showcase Integrity
            </h3>
            <p className="font-sans font-light text-sm text-[#5F6368] leading-relaxed mb-8">
              We are currently unable to establish a secure link to the live GitHub API endpoints. 
              Under our absolute **Authenticity Rule**, Quilonix never compiles mock repositories, placeholder cards, or fictional projects to decorate this workspace.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => fetchRepos(true)}
                className="clay-btn px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#111111] cursor-pointer"
              >
                Retry API Handshake
              </button>
              <a 
                href={SOCIAL_LINKS.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#111111] text-white hover:bg-[#111111]/90 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <span>Browse Quilonix GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B58A4B]" />
              </a>
            </div>
          </motion.div>
        ) : processedRepos.length === 0 ? (
          // EMPTY FILTER STATE
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-black/5 rounded-3xl p-12 text-center max-w-md mx-auto"
          >
            <p className="text-sm text-[#5F6368] mb-4">
              No public repositories matched your selected query parameters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLanguage('All');
              }}
              className="px-4 py-2 bg-[#FAFAF8] hover:bg-[#111111] hover:text-white border border-black/5 rounded-xl text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </motion.div>
        ) : (
          // REPOSITORIES GRID DISPLAY
          <div>
            {error && (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10 text-amber-800 text-xs font-sans mb-6">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {processedRepos.map((repo, idx) => (
                  <motion.div
                    key={repo.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.4) }}
                    className="bg-white hover:bg-white/80 border border-black/5 rounded-3xl p-6 md:p-8 relative flex flex-col justify-between shadow-[0_12px_40px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_50px_rgba(181,138,75,0.06)] hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div>
                      {/* Top Meta info */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-[#B58A4B]" />
                          <h3 className="font-sans font-bold text-base text-[#111111] group-hover:text-[#B58A4B] transition-colors break-words max-w-[170px] sm:max-w-xs">
                            {repo.name}
                          </h3>
                        </div>
                        
                        {/* License Tag */}
                        {repo.license && (
                          <span className="shrink-0 px-2.5 py-1 rounded-full bg-black/5 text-[9px] font-mono text-[#5F6368] font-bold uppercase tracking-wider">
                            {repo.license.spdx_id || repo.license.key.toUpperCase()}
                          </span>
                        )}
                      </div>

                      {/* Repo Description */}
                      <p className="font-sans font-light text-xs text-[#5F6368] leading-relaxed mb-6 min-h-[48px] line-clamp-3">
                        {repo.description || 'No description provided for this public repository.'}
                      </p>

                      {/* Dynamic Topics Tags */}
                      {repo.topics && repo.topics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {repo.topics.slice(0, 4).map((topic) => (
                            <span 
                              key={topic}
                              className="px-2 py-0.5 rounded bg-[#FAFAF8] border border-black/5 text-[9px] font-mono text-[#5F6368]"
                            >
                              {topic}
                            </span>
                          ))}
                          {repo.topics.length > 4 && (
                            <span className="px-2 py-0.5 rounded bg-[#FAFAF8] border border-black/5 text-[9px] font-mono text-[#5F6368]">
                              +{repo.topics.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Bottom stats and action CTA buttons */}
                    <div className="pt-6 border-t border-black/5 mt-auto">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#5F6368]">
                        {/* Main language */}
                        <div className="flex items-center gap-2">
                          {repo.language && (
                            <>
                              <span 
                                className="w-2 h-2 rounded-full" 
                                style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#999999' }}
                              />
                              <span className="text-xs font-sans text-[#111111]">{repo.language}</span>
                            </>
                          )}
                        </div>

                        {/* Stars / Forks */}
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 hover:text-[#111111] transition-colors">
                            <Star className="w-3.5 h-3.5 text-[#B58A4B]" />
                            {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1 hover:text-[#111111] transition-colors">
                            <GitFork className="w-3.5 h-3.5" />
                            {repo.forks_count}
                          </span>
                        </div>
                      </div>

                      {/* Push status or update stamp */}
                      <div className="flex items-center gap-1 text-[9px] font-mono text-[#5F6368]/60 mt-4">
                        <Calendar className="w-3 h-3" />
                        <span>Last pushed {formatLastUpdated(repo.pushed_at || repo.updated_at)}</span>
                      </div>

                      {/* Card Buttons */}
                      <div className="flex gap-2.5 mt-6 pt-1">
                        <a 
                          id={`btn-view-git-${repo.id}`}
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#111111] hover:bg-[#B58A4B] text-white rounded-xl text-[10px] font-mono uppercase tracking-wider font-bold transition-all shadow-sm"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>

                        {repo.homepage && (
                          <a 
                            id={`btn-view-demo-${repo.id}`}
                            href={repo.homepage.startsWith('http') ? repo.homepage : `https://${repo.homepage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-white border border-black/5 hover:border-[#B58A4B]/40 text-[#111111] rounded-xl text-[10px] font-mono uppercase tracking-wider font-bold transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-[#B58A4B]" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
