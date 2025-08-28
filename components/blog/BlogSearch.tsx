'use client'
import { useState } from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { Post } from '@/../../.contentlayer/generated'

interface BlogSearchProps {
  posts: Post[]
}

export default function BlogSearch({ posts }: BlogSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="max-w-2xl mx-auto blog-search-container">
      <div className="relative group">
        {/* Enhanced background with gradient */}
        <div 
          className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
            isFocused 
              ? 'bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 shadow-2xl shadow-purple-500/20' 
              : 'bg-gradient-to-r from-gray-50/50 to-gray-100/50 dark:from-gray-800/50 dark:to-gray-700/50 shadow-lg'
          }`}
          style={{ 
            filter: 'blur(12px)',
            transform: 'scale(1.05)',
            zIndex: 0
          }}
        />
        
        {/* Main search container */}
        <div className="relative z-10">
          {/* Search icon with enhanced styling */}
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <div className={`p-2 rounded-full transition-all duration-300 ${
              isFocused 
                ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400' 
                : 'bg-gray-100/50 dark:bg-gray-700/50 text-gray-400 dark:text-gray-500'
            }`}>
              <MagnifyingGlassIcon className="h-5 w-5" />
            </div>
          </div>
          
          {/* Enhanced input field */}
          <input
            type="text"
            placeholder="Search articles by title, author, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`
              block w-full pl-16 pr-6 py-5 
              border-2 rounded-2xl 
              bg-white/90 dark:bg-gray-900/90 backdrop-blur-md
              text-gray-900 dark:text-white 
              placeholder-gray-500 dark:placeholder-gray-400
              focus:outline-none focus:ring-0
              transition-all duration-500 ease-out
              text-lg font-medium
              ${isFocused 
                ? 'border-purple-500/60 shadow-2xl shadow-purple-500/30' 
                : 'border-gray-200/60 dark:border-gray-700/60 hover:border-gray-300/60 dark:hover:border-gray-600/60'
              }
            `}
            style={{
              boxShadow: isFocused 
                ? '0 0 0 4px rgba(139, 92, 246, 0.15), 0 25px 50px -12px rgba(139, 92, 246, 0.25)' 
                : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
            }}
          />
          
          {/* Enhanced focus ring with animation */}
          {isFocused && (
            <div 
              className="absolute inset-0 rounded-2xl pointer-events-none animate-pulse"
              style={{
                boxShadow: '0 0 0 3px rgba(139, 92, 246, 0.4), 0 0 0 6px rgba(139, 92, 246, 0.1)',
                zIndex: -1
              }}
            />
          )}
          
          {/* Animated bottom indicator */}
          <div 
            className={`absolute bottom-0 left-0 right-0 h-1 rounded-full transition-all duration-700 ${
              isFocused 
                ? 'bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 scale-x-100 opacity-100' 
                : 'bg-gray-300 dark:bg-gray-600 scale-x-0 opacity-0'
            }`}
            style={{ transformOrigin: 'left' }}
          />
          
          {/* Search results count badge */}
          {searchQuery && (
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
              <div className="bg-purple-500 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-lg">
                {filteredPosts.length}
              </div>
            </div>
          )}
        </div>
        
        {/* Enhanced search suggestions dropdown */}
        {searchQuery && filteredPosts.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-3 p-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl z-20 max-h-96 overflow-y-auto">
            <div className="space-y-3">
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-3">
                Found {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
              </div>
              {filteredPosts.slice(0, 5).map((post) => (
                <div 
                  key={post._id}
                  className="p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200 cursor-pointer group"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200 truncate">
                        {post.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                        {post.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                          {new Date(post.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                        {post.tags?.[0] && (
                          <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded-full">
                            {post.tags[0]}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-gray-400 group-hover:text-purple-500 transition-colors duration-200">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
              {filteredPosts.length > 5 && (
                <div className="text-center pt-2 border-t border-gray-200/50 dark:border-gray-700/50">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    +{filteredPosts.length - 5} more articles
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* No results message */}
        {searchQuery && filteredPosts.length === 0 && (
          <div className="absolute top-full left-0 right-0 mt-3 p-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl z-20">
            <div className="text-center">
              <div className="text-gray-400 dark:text-gray-500 mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                No articles found for "{searchQuery}"
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Try different keywords or browse all articles
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
