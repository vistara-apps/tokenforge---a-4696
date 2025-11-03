import React from 'react';
import { Trophy, Target, Zap, Star } from 'lucide-react';

const GameStats = ({ tokensCount }) => {
  const level = Math.floor(tokensCount / 3) + 1;
  const progress = (tokensCount % 3) * 33.33;
  const nextLevelTokens = 3 - (tokensCount % 3);

  const achievements = [
    {
      id: 1,
      name: 'First Token',
      description: 'Mint your first token',
      icon: Star,
      unlocked: tokensCount >= 1,
      progress: tokensCount >= 1 ? 100 : 0
    },
    {
      id: 2,
      name: 'Token Collector',
      description: 'Mint 5 tokens',
      icon: Trophy,
      unlocked: tokensCount >= 5,
      progress: Math.min((tokensCount / 5) * 100, 100)
    },
    {
      id: 3,
      name: 'Token Master',
      description: 'Mint 10 tokens',
      icon: Target,
      unlocked: tokensCount >= 10,
      progress: Math.min((tokensCount / 10) * 100, 100)
    }
  ];

  return (
    <div className="space-y-6">
      {/* Level Progress */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-500/20 rounded-xl">
              <Zap className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Level {level}</h3>
              <p className="text-blue-200">Token Forger</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-200">Next Level</p>
            <p className="text-white font-semibold">{nextLevelTokens} tokens</p>
          </div>
        </div>
        
        <div className="w-full bg-white/10 rounded-full h-3 mb-2">
          <div 
            className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-xs text-blue-200">
          {tokensCount} tokens minted • {Math.round(progress)}% to next level
        </p>
      </div>

      {/* Achievements */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Achievements</h3>
        <div className="space-y-3">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div 
                key={achievement.id}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  achievement.unlocked 
                    ? 'bg-green-500/20 border border-green-500/30' 
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${
                  achievement.unlocked ? 'bg-green-500/30' : 'bg-white/10'
                }`}>
                  <Icon className={`w-5 h-5 ${
                    achievement.unlocked ? 'text-green-400' : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${
                    achievement.unlocked ? 'text-white' : 'text-gray-300'
                  }`}>
                    {achievement.name}
                  </h4>
                  <p className="text-sm text-blue-200">{achievement.description}</p>
                  {!achievement.unlocked && achievement.progress > 0 && (
                    <div className="w-full bg-white/10 rounded-full h-1 mt-1">
                      <div 
                        className="bg-blue-500 h-1 rounded-full transition-all duration-300"
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                  )}
                </div>
                {achievement.unlocked && (
                  <div className="text-green-400 text-sm font-medium">✓</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GameStats;