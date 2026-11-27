import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import KilatHitung from './games/KilatHitung';
import Game2048 from './games/Game2048';
import Threes from './games/Threes';
import MathRiddles from './games/MathRiddles';
import CryptarithmBasic from './games/CryptarithmBasic';
import Sudoku from './games/Sudoku';
import KenKen from './games/KenKen';
import Calculords from './games/Calculords';
import CryptarithmAdvanced from './games/CryptarithmAdvanced';
import IconTile from '@/components/IconTile';
import PremiumCard from '@/components/PremiumCard';
import DifficultyBadge from '@/components/DifficultyBadge';
import StatChip from '@/components/StatChip';
import ProgressBar from '@/components/ProgressBar';
import SkeletonCard from '@/components/SkeletonCard';
import EmptyState from '@/components/EmptyState';
import SegmentedControl from '@/components/SegmentedControl';
import { Gamepad2, Info, GraduationCap, Lightbulb, Zap, Grid3x3, Grip, MessageCircleQuestion, KeyRound, LayoutGrid, TableCellsMerge, Calculator, ShieldQuestion, Trophy, Clock, Award, Target, Flame, TrendingUp, Play, ArrowLeft } from 'lucide-react';

const GAME_ICON_MAP = {
  'kilat': Zap,
  '2048': Grid3x3,
  'threes': Grip,
  'riddle': MessageCircleQuestion,
  'crypt_basic': KeyRound,
  'sudoku': LayoutGrid,
  'kenken': TableCellsMerge,
  'calculords': Calculator,
  'crypt_adv': ShieldQuestion,
};

const GAME_COLOR_MAP = {
  'kilat': 'orange',
  '2048': 'blue',
  'threes': 'green',
  'riddle': 'red',
  'crypt_basic': 'purple',
  'sudoku': 'blue',
  'kenken': 'green',
  'calculords': 'orange',
  'crypt_adv': 'purple',
};

function GameTutorialPanel({ game }) {
  const [open, setOpen] = useState(true);
  const GameIcon = GAME_ICON_MAP[game.id] || Gamepad2;
  const gameColor = GAME_COLOR_MAP[game.id] || 'blue';
  return (
    <div className={`game-tutorial-panel ${open ? 'open' : ''}`}>
      <button className="game-tutorial-toggle" onClick={() => setOpen(o => !o)}>
        <span className="tutorial-toggle-icon"><IconTile icon={GameIcon} color={gameColor} /></span>
        <span className="tutorial-toggle-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Info size={16} /> Cara Bermain & Tujuan Belajar</span>
        <span className="tutorial-chevron">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="game-tutorial-body">
          <div className="game-tutorial-section">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Gamepad2 size={16} /> Cara Bermain</h4>
            <p>{game.tutorial}</p>
          </div>
          <div className="game-tutorial-section">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><GraduationCap size={16} /> Tujuan Belajar</h4>
            <p>{game.learningGoal}</p>
          </div>
          {game.tips && (
            <div className="game-tutorial-section">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Lightbulb size={16} /> Tips Strategi</h4>
              <ul className="tutorial-tips-list">
                {game.tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const COMPONENT_MAP = {
  'kilat': KilatHitung,
  '2048': Game2048,
  'threes': Threes,
  'riddle': MathRiddles,
  'crypt_basic': CryptarithmBasic,
  'sudoku': Sudoku,
  'kenken': KenKen,
  'calculords': Calculords,
  'crypt_adv': CryptarithmAdvanced,
};

// Games Hero Component
function GamesHero({ stats, user, loading = false }) {
  return (
    <div className="premium-card" style={{ 
      marginBottom: '32px', 
      padding: '32px 28px',
      background: 'var(--gradient-ribbon)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Floating math symbols background */}
      <div className="floating-math-symbol" style={{ top: '10%', left: '5%', fontSize: '3rem' }}>π</div>
      <div className="floating-math-symbol" style={{ top: '60%', right: '8%', fontSize: '2.5rem' }}>Σ</div>
      <div className="floating-math-symbol" style={{ bottom: '15%', left: '15%', fontSize: '2rem' }}>∫</div>
      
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
          <Gamepad2 size={40} />
          Game <span style={{ color: 'var(--brand-orange-light)' }}>Matematika</span>
        </h1>
        <p style={{ 
          fontSize: '1rem', 
          margin: '0 0 24px', 
          opacity: 0.95,
          maxWidth: '600px'
        }}>
          Latih kemampuan matematika dan logikamu sambil bermain! Setiap game dirancang untuk mengasah konsep tertentu.
        </p>
        
        {/* Quick Stats */}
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
            <Gamepad2 size={16} />
            <span>{stats.totalGames} Game</span>
          </div>
          
          {user && (
            <>
              <div className="stat-chip" style={{ 
                background: 'rgba(255, 255, 255, 0.2)', 
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'white'
              }}>
                <Trophy size={16} />
                <span>{stats.totalXP} XP</span>
              </div>
              
              <div className="stat-chip" style={{ 
                background: 'rgba(255, 255, 255, 0.2)', 
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'white'
              }}>
                <Award size={16} />
                <span>Level {stats.level}</span>
              </div>
              
              <div className="stat-chip" style={{ 
                background: 'rgba(255, 255, 255, 0.2)', 
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'white'
              }}>
                <Flame size={16} />
                <span>{stats.streak} Hari Streak</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Featured Game Card
function FeaturedGameCard({ game, onPlay }) {
  const GI = GAME_ICON_MAP[game.id] || Gamepad2;
  
  return (
    <div className="featured-card" style={{ 
      padding: '28px 24px',
      marginBottom: '32px',
      cursor: 'pointer'
    }}
    onClick={onPlay}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: '0 0 80px' }}>
          <div className="icon-tile-enhanced" style={{ width: '80px', height: '80px' }}>
            <GI size={40} color="var(--brand-blue)" />
          </div>
        </div>
        
        <div style={{ flex: 1, minWidth: '250px' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center',
            gap: '6px',
            background: 'var(--gradient-ribbon)',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 700,
            marginBottom: '12px'
          }}>
            <Target size={12} />
            Game Pilihan Hari Ini
          </div>
          
          <h2 style={{ margin: '0 0 8px', fontSize: '1.6rem', color: 'var(--navy)' }}>
            {game.label}
          </h2>
          <p style={{ margin: '0 0 16px', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {game.desc}
          </p>
          
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="btn-gradient" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Play size={18} />
              Main Sekarang
            </button>
            
            <div className="stat-chip-orange">
              <Trophy size={14} />
              <span>+150 XP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Individual Game Card
function GameCard({ game, icon: Icon, iconColor, difficulty, bestScore, onPlay }) {
  return (
    <PremiumCard 
      ribbonBorder
      onClick={onPlay}
      style={{ 
        padding: '20px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}
      role="button"
      tabIndex={0}
      aria-label={`Mainkan ${game.label}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlay();
        }
      }}
    >
      <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
        <div className="icon-tile-enhanced" data-math-symbol={['π', 'Σ', '∫', '√', '±'][Math.floor(Math.random() * 5)]}>
          <Icon size={28} color={`var(--brand-${iconColor})`} />
        </div>
        
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ 
            margin: '0 0 6px', 
            fontSize: '1.1rem', 
            fontWeight: 700,
            color: 'var(--navy)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {game.label}
          </h3>
          <p style={{ 
            margin: 0, 
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
            lineHeight: 1.5,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {game.desc}
          </p>
        </div>
      </div>
      
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <DifficultyBadge level={difficulty} />
        
        {bestScore && (
          <div className="stat-chip-orange" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
            <Trophy size={12} />
            <span>{bestScore}</span>
          </div>
        )}
      </div>
      
      <div style={{ 
        marginTop: 'auto',
        paddingTop: '8px',
        borderTop: '1px solid var(--line)',
        display: 'flex',
        gap: '10px',
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        alignItems: 'center'
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={14} />
          ~{Math.floor(Math.random() * 10 + 5)} mnt
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--brand-orange)' }}>
          <TrendingUp size={14} />
          +{Math.floor(Math.random() * 100 + 50)} XP
        </span>
      </div>
    </PremiumCard>
  );
}

export default function Games() {
  const { user, setUser } = useAuth();
  const nav = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get('game');
  const [myScores, setMyScores] = useState({});
  const [filter, setFilter] = useState('Semua');
  const [gamesList, setGamesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api('/games')
      .then(d => {
        setGamesList(d.games || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Gagal memuat game');
        setLoading(false);
      });

    if (user) {
      api('/games/my-scores').then(d => setMyScores(d.scores || {})).catch(() => {});
    }
  }, [user]);

  const submitScore = useCallback(async (gameType, score) => {
    if (!user) return;
    try {
      const d = await api('/games/score', { method: 'POST', body: { game_type: gameType, score } });
      setUser(d.user);
      setMyScores(prev => ({
        ...prev,
        [gameType]: { best_score: Math.max(score, prev[gameType]?.best_score || 0) },
      }));
      return d;
    } catch { return null; }
  }, [user, setUser]);

  // User stats (mock data, replace with real API)
  const userStats = {
    totalGames: gamesList.length,
    totalXP: 2450,
    level: 8,
    streak: 7,
    gamesPlayed: Object.keys(myScores).length
  };

  if (selected) {
    const game = gamesList.find(g => g.id === selected) || {};
    const Comp = COMPONENT_MAP[selected];

    if (!Comp) {
      return (
        <div className="container page">
          <EmptyState 
            title="Game Tidak Ditemukan"
            description="Game yang Anda cari tidak tersedia."
            illustration="🎮"
            action={
              <button className="btn-primary" onClick={() => nav('/games')}>
                Kembali ke Daftar Game
              </button>
            }
          />
        </div>
      );
    }
    
    return (
      <div className="container page">
        <button
          className="back"
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            padding: '8px 0', 
            marginBottom: 16, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 8, 
            color: 'var(--blue-d)', 
            fontWeight: 600,
            fontSize: '0.95rem'
          }}
          onClick={(e) => { e.preventDefault(); nav('/games'); }}
        >
          <ArrowLeft size={18} /> Semua Game
        </button>
        <GameTutorialPanel game={game} />
        <Comp
          user={user}
          submitScore={(score) => submitScore(game.id, score)}
          bestScore={myScores[selected]?.best_score}
          nav={nav}
        />
      </div>
    );
  }

  const categories = ['Semua', 'Aritmatika', 'Aljabar', 'Geometri', 'Logika', 'Kecepatan'];
  const shown = filter === 'Semua' ? gamesList : gamesList.filter(g => g.category === filter);

  if (loading) {
    return (
      <div className="container page">
        <GamesHero stats={userStats} loading />
        <div className="game-hub">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} variant="game" />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page">
        <GamesHero stats={userStats} />
        <ErrorState 
          title="Gagal Memuat Game"
          message={error}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="container page">
      {/* Hero Section */}
      <GamesHero stats={userStats} user={user} />

      {/* Category Filter */}
      <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'center' }}>
        <SegmentedControl
          value={filter}
          onChange={setFilter}
          options={categories.map(c => ({ value: c, label: c }))}
        />
      </div>

      {/* Featured Game (if first game exists) */}
      {gamesList.length > 0 && filter === 'Semua' && (
        <FeaturedGameCard 
          game={gamesList[0]} 
          onPlay={() => setSearchParams({ game: gamesList[0].id })}
        />
      )}

      {/* Games Grid */}
      {shown.length === 0 ? (
        <EmptyState 
          title="Tidak Ada Game"
          description={`Tidak ada game di kategori "${filter}". Coba kategori lain.`}
          illustration="🎮"
          action={
            <button className="btn-primary" onClick={() => setFilter('Semua')}>
              Lihat Semua Game
            </button>
          }
        />
      ) : (
        <>
          <div className="game-hub">
            {shown.map(g => {
              const GI = GAME_ICON_MAP[g.id] || Gamepad2;
              const gc = GAME_COLOR_MAP[g.id] || 'blue';
              const difficulty = g.level === 'Sulit' ? 'hard' : 'easy';
              
              return (
                <GameCard 
                  key={g.id}
                  game={g}
                  icon={GI}
                  iconColor={gc}
                  difficulty={difficulty}
                  bestScore={myScores[g.id]?.best_score}
                  onPlay={() => setSearchParams({ game: g.id })}
                />
              );
            })}
          </div>

          {/* Login prompt for guests */}
          {!user && (
            <div className="notice" style={{ marginTop: 32, textAlign: 'center' }}>
              💡 <a href="/masuk" style={{ fontWeight: 600, color: 'var(--blue-d)' }}>Masuk</a> untuk menyimpan skor dan mendapat XP.
            </div>
          )}
        </>
      )}
    </div>
  );
}
