import { Target, Trash2, CheckCircle, TrendingUp } from 'lucide-react';

export const GoalCard = ({ goal, currentScore, onDelete }) => {
  const isCompleted = goal.status === 'completed';
  const pointsNeeded = goal.targetScore - currentScore;
  const pointsGained = currentScore - goal.startScore;
  
  const getColorClasses = () => {
    if (isCompleted) return 'border-green-500 bg-green-50';
    if (goal.progress >= 75) return 'border-blue-500 bg-blue-50';
    if (goal.progress >= 50) return 'border-yellow-500 bg-yellow-50';
    return 'border-gray-300 bg-white';
  };
  
  return (
    <div className={`border-2 rounded-xl p-4 transition-all ${getColorClasses()}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="text-3xl flex-shrink-0">
            {isCompleted ? '✅' : goal.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-lg text-navy-900 mb-1">
              {goal.title}
            </h4>
            <p className="text-sm text-gray-600">
              {goal.description}
            </p>
          </div>
        </div>
        
        <button
          onClick={() => onDelete(goal.id)}
          className="text-gray-400 hover:text-red-500 transition-colors p-1"
          title="Delete goal"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs font-medium mb-1">
          <span className="text-gray-600">
            {goal.startScore} → {goal.targetScore}
          </span>
          <span className={isCompleted ? 'text-green-600' : 'text-primary-600'}>
            {goal.progress}%
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              isCompleted 
                ? 'bg-green-500' 
                : 'bg-gradient-to-r from-primary-500 to-primary-600'
            }`}
            style={{ width: `${goal.progress}%` }}
          />
        </div>
      </div>
      
      {/* Status */}
      <div className="flex items-center justify-between text-sm">
        {isCompleted ? (
          <div className="flex items-center gap-2 text-green-600 font-semibold">
            <CheckCircle className="w-4 h-4" />
            <span>Goal Achieved! 🎉</span>
          </div>
        ) : pointsNeeded > 0 ? (
          <div className="flex items-center gap-2 text-gray-600">
            <TrendingUp className="w-4 h-4" />
            <span>{pointsNeeded} points to go</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle className="w-4 h-4" />
            <span>Target reached!</span>
          </div>
        )}
        
        {pointsGained > 0 && !isCompleted && (
          <span className="text-xs text-green-600 font-medium">
            +{pointsGained} gained
          </span>
        )}
      </div>
      
      {/* Created Date */}
      <div className="mt-2 pt-2 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Started: {new Date(goal.createdAt).toLocaleDateString()}
          {isCompleted && goal.completedAt && (
            <span className="ml-2">
              • Completed: {new Date(goal.completedAt).toLocaleDateString()}
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

export default GoalCard;

