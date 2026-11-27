import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, CheckCircle, Target, Puzzle, Trophy, Clock, Lock, Sparkles, Calendar, Timer } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import SegmentedControl from '@/components/SegmentedControl';
import PremiumCard from '@/components/PremiumCard';
import DifficultyBadge from '@/components/DifficultyBadge';
import SkeletonCard from '@/components/SkeletonCard';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';

/* Utilitas: tentukan warna banner berdasarkan tipe puzzle */
function getBannerGradient(type = '') {
  const t = type.toLowerCase();
  if (t.includes('cryptarithm') || t.includes('crypto')) return 'linear-gradient(135deg, #EDE9FE 0%, #C4B5FD 100%)';
  if (t.includes('riddle') || t.includes('teka')) return 'linear-gradient(135deg, #DCFCE7 0%, #86EFAC 100%)';
  if (t.includes('sudoku')) return 'linear-gradient(135deg, #DBEAFE 0%, #93C5FD 100%)';
  if (t.includes('kenken')) return 'linear-gradient(135deg, #FEF3C7 0%, #FDE047 100%)';
  return 'linear-gradient(135deg, #E0F2FE 0%, #7DD3FC 100%)';
}

/* Icon component mapping per tipe */
function getPuzzleIcon(type = '') {
  const t = type.toLowerCase();
  const iconProps = { size: 36, strokeWidth: 2 };
  if (t.includes('cryptarithm') || t.includes('crypto')) return <Lock {...iconProps} />;
  if (t.includes('riddle') || t.includes('teka')) return <Sparkles {...iconProps} />;
  if (t.includes('sudoku')) return <Target {...iconProps} />;
  if (t.includes('kenken')) return <Trophy {...iconProps} />;
  return <Puzzle {...iconProps} />;
}

/* Label badge yang lebih bersih */
function formatType(type = '') {
  if (!type) return 'Puzzle';
  return type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' ');
}

function getDiffLabel(difficulty = '') {
  const d = difficulty?.toLowerCase();
  if (d === 'hard' || d === 'sulit') return 'Sulit';
  if (d === 'medium' || d === 'sedang') return 'Sedang';
  if (d === 'easy' || d === 'mudah') return 'Mudah';
  return difficulty || 'Sedang';
}

function getDiffLevel(difficulty = '') {
  const d = difficulty?.toLowerCase();
  if (d === 'hard' || d === 'sulit') return 'hard';
  if (d === 'easy' || d === 'mudah') return 'easy';
  return 'medium';
}

// Premium Hero Component for Puzzle Page
function PuzzleHero({ totalCount, solvedCount, progressPercentage, user, loading }) {
  return (
    <div className="premium-card" style={{ 
      marginBottom: '32px', 
      padding: '32px 28px',
      background: 'var(--gradient-ribbon)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Puzzle piece decorative elements */}
      <div style={{ 
        position: 'absolute', 
        top: '10%', 
        right: '5%', 
        fontSize: '4rem',
        opacity: 0.15
      }}>
        🧩
      </div>
      <div style={{ 
        position: 'absolute', 
        bottom: '10%', 
        left: '8%', 
        fontSize: '3rem',
        opacity: 0.12
      }}>
        🧩
      </div>
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={{ 
          fontSize: 'clamp(2rem, 5vw, 2.8rem)', 
          fontWeight: 800, 
          margin: '0 0 12px',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap'
        }}>
          <Puzzle size={40} />
          Puzzle <span style={{ color: 'var(--brand-orange-light)' }}>Matematika</span>
        </h1>
        <p style={{ 
          fontSize: '1rem', 
          margin: '0 0 24px', 
          opacity: 0.95,
          maxWidth: '600px'
        }}>
          Selesaikan teka-teki untuk mendapat poin tambahan dan mengasah logika matematika.
        </p>
        
        {/* Quick Stats */}
        {!loading && (
          <div style={{ 
            display: 'flex', 
            gap: '16px', 
            flexWrap: 'wrap',
            marginTop: '20px'
          }}>
            <div className="stat-chip" style={{ 
              background: 'rgba(255, 255, 255, 0.2)', 
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: 'white'
            }}>
              <Package size={16} />
              <span>{totalCount} Puzzle</span>
            </div>
            
            {user && (
              <>
                <div className="stat-chip" style={{ 
                  background: 'rgba(255, 255, 255, 0.2)', 
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: 'white'
                }}>
                  <CheckCircle size={16} />
                  <span>{solvedCount} Selesai</span>
                </div>
                
                <div className="stat-chip" style={{ 
                  background: 'rgba(255, 255, 255, 0.2)', 
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: 'white'
                }}>
                  <Target size={16} />
                  <span>{progressPercentage}% Progres</span>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Individual Puzzle Card Component
function PuzzleCard({ puzzle, typeLabel, diffLabel, diffLevel, solved }) {
  const bannerGradient = getBannerGradient(puzzle.type);
  const puzzleIcon = getPuzzleIcon(puzzle.type);
  
  return (
    <Link to={`/puzzle/${puzzle.id}`}>
      <PremiumCard 
        ribbonBorder
        style={{ 
          padding: 0,
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          textDecoration: 'none',
          color: 'inherit'
        }}
        role="article"
        aria-label={`${puzzle.title} — ${typeLabel}, ${diffLabel}`}
      >
        {/* Banner with icon */}
        <div style={{ 
          height: '100px',
          background: bannerGradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--navy)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {puzzleIcon}
          
          {/* Difficulty indicator on banner */}
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px'
          }}>
            <DifficultyBadge 
              level={diffLevel}
              label={diffLabel}
              size={12}
            />
          </div>
        </div>
        
        {/* Body */}
        <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Category and Status Badges */}
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            flexWrap: 'wrap',
            marginBottom: '12px',
            alignItems: 'center'
          }}>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '9999px',
              background: 'var(--surface)',
              color: 'var(--brand-blue)',
              border: '1px solid var(--line)'
            }}>
              {typeLabel}
            </span>
            
            {solved && (
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: '9999px',
                background: 'var(--ok-bg)',
                color: 'var(--ok)',
                border: '1px solid var(--ok-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <CheckCircle size={12} />
                Selesai
              </span>
            )}
            
            {!solved && puzzle.points && (
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: '9999px',
                background: 'rgba(249, 115, 22, 0.1)',
                color: 'var(--brand-orange)',
                border: '1px solid var(--brand-orange-light)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <Trophy size={12} />
                +{puzzle.points} poin
              </span>
            )}
          </div>
          
          {/* Title */}
          <h3 style={{ 
            margin: '0 0 10px', 
            fontSize: '1.1rem', 
            fontWeight: 700,
            color: 'var(--navy)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {puzzle.title}
          </h3>
          
          {/* Description */}
          {puzzle.description && (
            <p style={{ 
              margin: '0 0 16px', 
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              flex: 1
            }}>
              {puzzle.description}
            </p>
          )}
          
          {/* Footer with meta info */}
          <div style={{ 
            marginTop: 'auto',
            paddingTop: '12px',
            borderTop: '1px solid var(--line)',
            display: 'flex',
            gap: '12px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={14} />
              ~{Math.floor(Math.random() * 15 + 10)} mnt
            </span>
            
            <button className="btn-primary" style={{ 
              padding: '6px 16px',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              {solved ? '🔁 Ulangi' : '▶ Mulai'}
            </button>
          </div>
        </div>
      </PremiumCard>
    </Link>
  );
}

export default function PuzzleList() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [difficultyFilter, setDifficultyFilter] = useState('Semua');

  const fetchPuzzles = () => {
    setLoading(true);
    setError(null);
    api('/puzzles')
      .then((d) => { setData(d); setLoading(false); })
      .catch((err) => { setError(err.message || 'Gagal memuat puzzle'); setLoading(false); });
  };

  useEffect(() => {
    fetchPuzzles();
  }, []);

  /* Daftar tipe unik untuk chip filter */
  const types = data
    ? ['Semua', ...new Set(data.puzzles.map((p) => formatType(p.type)))]
    : ['Semua'];

  const difficulties = ['Semua', 'Mudah', 'Sedang', 'Sulit'];

  // Filter logic
  let shown = data?.puzzles || [];
  if (categoryFilter !== 'Semua') {
    shown = shown.filter((p) => formatType(p.type) === categoryFilter);
  }
  if (difficultyFilter !== 'Semua') {
    shown = shown.filter((p) => getDiffLabel(p.difficulty) === difficultyFilter);
  }

  const solvedCount = data?.solved?.length ?? 0;
  const totalCount = data?.puzzles?.length ?? 0;
  const progressPercentage = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div className="container page">
      {/* Premium Hero Header */}
      <PuzzleHero 
        totalCount={totalCount}
        solvedCount={solvedCount}
        progressPercentage={progressPercentage}
        user={user}
        loading={loading}
      />

      {/* Filter Bar */}
      {!loading && !error && (
        <div style={{ marginBottom: '28px' }}>
          <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
            <SegmentedControl
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={types.map(t => ({ value: t, label: t }))}
            />
          </div>
          
          {categoryFilter !== 'Semua' && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <SegmentedControl
                value={difficultyFilter}
                onChange={setDifficultyFilter}
                options={difficulties.map(d => ({ value: d, label: d }))}
                size="compact"
              />
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="puzzle-hub">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} variant="puzzle" />)}
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <ErrorState 
          title="Gagal Memuat Puzzle"
          message={error}
          onRetry={fetchPuzzles}
        />
      )}

      {/* Data State */}
      {!loading && !error && data && (
        <>
          {shown.length === 0 ? (
            <EmptyState 
              title="Tidak Ada Puzzle"
              description={`Tidak ada puzzle yang sesuai dengan filter "${categoryFilter}" dan "${difficultyFilter}".`}
              illustration="🧩"
              action={
                <button 
                  className="btn-primary" 
                  onClick={() => {
                    setCategoryFilter('Semua');
                    setDifficultyFilter('Semua');
                  }}
                >
                  Reset Filter
                </button>
              }
            />
          ) : (
            <div className="puzzle-hub">
              {shown.map((p) => {
                const solved = data.solved?.includes(p.id);
                const typeLabel = formatType(p.type);
                const diffLabel = getDiffLabel(p.difficulty);
                const diffLevel = getDiffLevel(p.difficulty);
                
                return (
                  <PuzzleCard 
                    key={p.id}
                    puzzle={p}
                    typeLabel={typeLabel}
                    diffLabel={diffLabel}
                    diffLevel={diffLevel}
                    solved={solved}
                  />
                );
              })}
            </div>
          )}

          {/* Login Prompt */}
          {!user && totalCount > 0 && (
            <div className="notice" style={{ marginTop: 32, textAlign: 'center' }}>
              💡 <Link to="/masuk" style={{ fontWeight: 600, color: 'var(--blue-d)' }}>Masuk</Link> untuk menyimpan progres puzzle dan mendapatkan poin.
            </div>
          )}
        </>
      )}
    </div>
  );
}
