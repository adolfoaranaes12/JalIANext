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
    <div className="w-[35%] max-w-xl mx-auto blog-search-container">
      <div className="relative group">
        {/* Enhanced background with gradient */}
        <div 
          style={{
            position: 'absolute',
            inset: '0',
            borderRadius: '1rem',
            transition: 'all 0.5s ease',
            filter: 'blur(12px)',
            transform: 'scale(1.05)',
            zIndex: 0,
            background: isFocused 
              ? 'linear-gradient(to right, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))'
              : 'linear-gradient(to right, rgba(249, 250, 251, 0.5), rgba(243, 244, 246, 0.5))',
            boxShadow: isFocused 
              ? '0 25px 50px -12px rgba(139, 92, 246, 0.2)'
              : '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
          }}
        />
        
        {/* Main search container */}
        <div style={{ position: 'relative', zIndex: 10 }}>
          {/* Search icon with enhanced styling */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '0.75rem',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            zIndex: 20,
            color: isFocused 
              ? '#8b5cf6'
              : '#9ca3af',
            transition: 'all 0.3s ease'
          }}>
            <MagnifyingGlassIcon style={{ width: '1rem', height: '1rem' }} />
          </div>
          
          {/* Enhanced input field */}
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
                                        style={{
                '--placeholder-color': 'var(--text-secondary, #6b7280)',
                '--border-color': isFocused 
                  ? 'rgba(139, 92, 246, 0.6)'
                  : 'var(--border-color, rgba(229, 231, 235, 0.6))',
                width: '100%',
                paddingLeft: '2.5rem',
                paddingRight: '2.5rem',
                paddingTop: '0.75rem',
                paddingBottom: '0.75rem',
                border: '2px solid',
                borderColor: isFocused 
                  ? 'rgba(139, 92, 246, 0.6)'
                  : 'var(--border-color, rgba(229, 231, 235, 0.6))',
                borderRadius: '1rem',
                background: 'var(--card-bg, rgba(255, 255, 255, 0.9))',
                color: 'var(--text-primary, #111827)',
                fontSize: '0.875rem',
                fontWeight: '500',
                outline: 'none',
                transition: 'all 0.5s ease',
                boxShadow: isFocused 
                  ? '0 0 0 4px rgba(139, 92, 246, 0.15), 0 25px 50px -12px rgba(139, 92, 246, 0.25)'
                  : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)'
              } as React.CSSProperties & {
                '--placeholder-color': string;
                '--border-color': string;
              }}
          />
          
          {/* Enhanced focus ring with animation */}
          {isFocused && (
            <div 
              style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '1rem',
                pointerEvents: 'none',
                zIndex: -1,
                boxShadow: '0 0 0 3px rgba(139, 92, 246, 0.4), 0 0 0 6px rgba(139, 92, 246, 0.1)',
                animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
              }}
            />
          )}
          
          {/* Animated bottom indicator */}
          <div 
            style={{
              position: 'absolute',
              bottom: '0',
              left: '0',
              right: '0',
              height: '3px',
              borderRadius: '9999px',
              transition: 'all 0.7s ease',
              transformOrigin: 'left',
              background: isFocused 
                ? 'linear-gradient(to right, #8b5cf6, #3b82f6, #8b5cf6)'
                : '#d1d5db',
              transform: isFocused ? 'scaleX(1)' : 'scaleX(0)',
              opacity: isFocused ? 1 : 0
            }}
          />
          
          {/* Search results count badge */}
          {searchQuery && (
            <div style={{
              position: 'absolute',
              top: '50%',
              right: '0.5rem',
              transform: 'translateY(-50%)'
            }}>
              <div style={{
                background: '#8b5cf6',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: '600',
                padding: '0.125rem 0.5rem',
                borderRadius: '9999px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
              }}>
                {filteredPosts.length}
              </div>
            </div>
          )}
        </div>
        
        {/* Enhanced search suggestions dropdown - wider than container */}
        {searchQuery && filteredPosts.length > 0 && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '0.75rem',
            padding: '1rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: '1rem',
            border: '1px solid rgba(229, 231, 235, 0.5)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            zIndex: 20,
            maxHeight: '24rem',
            overflowY: 'auto',
            minWidth: '400px',
            width: 'max-content'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{
                fontSize: '0.875rem',
                color: '#4b5563',
                fontWeight: '500',
                marginBottom: '0.75rem'
              }}>
                Found {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
              </div>
              {filteredPosts.slice(0, 5).map((post) => (
                <div 
                  key={post._id}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(243, 244, 246, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#111827',
                        margin: 0,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {post.title}
                      </h4>
                      <p style={{
                        fontSize: '0.75rem',
                        color: '#6b7280',
                        margin: '0.25rem 0 0 0',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {post.description}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <span style={{
                          fontSize: '0.75rem',
                          color: '#9ca3af'
                        }}>
                          {new Date(post.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                        {post.tags?.[0] && (
                          <span style={{
                            fontSize: '0.75rem',
                            background: 'rgba(139, 92, 246, 0.1)',
                            color: '#8b5cf6',
                            padding: '0.125rem 0.5rem',
                            borderRadius: '9999px'
                          }}>
                            {post.tags[0]}
                          </span>
                        )}
                      </div>
                    </div>
                    <div style={{
                      color: '#9ca3af',
                      transition: 'color 0.2s ease'
                    }}>
                      <svg style={{ width: '1rem', height: '1rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
              {filteredPosts.length > 5 && (
                <div style={{
                  textAlign: 'center',
                  paddingTop: '0.5rem',
                  borderTop: '1px solid rgba(229, 231, 235, 0.5)'
                }}>
                  <span style={{
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    +{filteredPosts.length - 5} more articles
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* No results message - wider than container */}
        {searchQuery && filteredPosts.length === 0 && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '0.75rem',
            padding: '1rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: '1rem',
            border: '1px solid rgba(229, 231, 235, 0.5)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            zIndex: 20,
            minWidth: '300px',
            width: 'max-content'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                color: '#9ca3af',
                marginBottom: '0.5rem'
              }}>
                <svg style={{ width: '2rem', height: '2rem', margin: '0 auto' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p style={{
                fontSize: '0.875rem',
                color: '#4b5563',
                margin: 0
              }}>
                No articles found for "{searchQuery}"
              </p>
              <p style={{
                fontSize: '0.75rem',
                color: '#6b7280',
                margin: '0.25rem 0 0 0'
              }}>
                Try different keywords or browse all articles
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
