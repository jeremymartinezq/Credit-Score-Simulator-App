import { useState } from 'react';
import { Plus, X, Play, GitCompare, Trash2, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import useSimulationStore from '../../store/useSimulationStore';
import api from '../../services/api';

export const WhatIfBuilder = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scenarios, setScenarios] = useState([]);
  const [isComparing, setIsComparing] = useState(false);
  
  const {
    currentScore,
    utilization,
    paymentHistory,
    accountAge,
    inquiries,
  } = useSimulationStore();
  
  const addScenario = () => {
    const newScenario = {
      id: Date.now(),
      name: `Scenario ${scenarios.length + 1}`,
      params: {
        current_score: currentScore,
        utilization,
        payment_history: paymentHistory,
        account_age: accountAge,
        inquiries,
        add_card: false,
        missed_payment: false,
        pay_off_loan: false,
        close_old_account: false,
        pay_down_balance: false,
        max_out_card: false,
        consolidate_debt: false,
        become_authorized_user: false,
        dispute_error: false,
        apply_for_mortgage: false,
      },
      result: null,
      loading: false,
      expanded: true,
    };
    setScenarios([...scenarios, newScenario]);
  };
  
  const toggleExpanded = (id) => {
    setScenarios(scenarios.map(s => 
      s.id === id ? { ...s, expanded: !s.expanded } : s
    ));
  };
  
  const removeScenario = (id) => {
    setScenarios(scenarios.filter(s => s.id !== id));
  };
  
  const duplicateScenario = (id) => {
    const scenario = scenarios.find(s => s.id === id);
    if (scenario) {
      const newScenario = {
        ...scenario,
        id: Date.now(),
        name: `${scenario.name} (Copy)`,
        result: null,
        loading: false,
      };
      setScenarios([...scenarios, newScenario]);
    }
  };
  
  const updateScenarioParam = (id, param, value) => {
    setScenarios(scenarios.map(s => 
      s.id === id 
        ? { ...s, params: { ...s.params, [param]: value } }
        : s
    ));
  };
  
  const updateScenarioName = (id, name) => {
    setScenarios(scenarios.map(s => 
      s.id === id ? { ...s, name } : s
    ));
  };
  
  const runScenario = async (id) => {
    setScenarios(scenarios.map(s => 
      s.id === id ? { ...s, loading: true } : s
    ));
    
    const scenario = scenarios.find(s => s.id === id);
    
    try {
      const response = await api.post('/api/simulate', scenario.params);
      setScenarios(scenarios.map(s => 
        s.id === id 
          ? { ...s, result: response.data, loading: false }
          : s
      ));
    } catch (error) {
      console.error('Simulation error:', error);
      setScenarios(scenarios.map(s => 
        s.id === id ? { ...s, loading: false } : s
      ));
    }
  };
  
  const runAllScenarios = async () => {
    setIsComparing(true);
    for (const scenario of scenarios) {
      await runScenario(scenario.id);
    }
    setIsComparing(false);
  };
  
  const completedScenarios = scenarios.filter(s => s.result !== null);
  
  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 left-6 z-40 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-full p-4 shadow-xl hover:shadow-2xl transition-all hover:scale-110"
        title="What-If Scenarios"
      >
        <GitCompare className="w-6 h-6" />
        {scenarios.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
            {scenarios.length}
          </span>
        )}
      </button>
      
      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
              onClick={() => setIsOpen(false)}
            />

            {/* Modal panel */}
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-6xl sm:w-full">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <GitCompare className="w-8 h-8 text-white" />
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        What-If Scenario Builder
                      </h3>
                      <p className="text-white text-sm opacity-90">
                        Compare multiple scenarios side-by-side
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:text-gray-200 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-6 max-h-96 overflow-y-auto">
                {/* Actions */}
                <div className="flex gap-3 mb-6">
                  <button
                    onClick={addScenario}
                    disabled={scenarios.length >= 4}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add Scenario {scenarios.length >= 4 && '(Max 4)'}
                  </button>
                  
                  {scenarios.length > 0 && (
                    <button
                      onClick={runAllScenarios}
                      disabled={isComparing}
                      className="btn-primary flex items-center gap-2"
                    >
                      <Play className="w-5 h-5" />
                      {isComparing ? 'Running All...' : 'Run All Scenarios'}
                    </button>
                  )}
                </div>
                
                {/* Scenarios */}
                {scenarios.length === 0 ? (
                  <div className="text-center py-12">
                    <GitCompare className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-600 mb-2">No scenarios created yet</p>
                    <p className="text-sm text-gray-500 mb-4">
                      Create multiple scenarios to compare different credit outcomes
                    </p>
                    <button onClick={addScenario} className="btn-primary">
                      Create First Scenario
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {scenarios.map((scenario) => (
                      <div key={scenario.id} className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white">
                        {/* Header */}
                        <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <input
                              type="text"
                              value={scenario.name}
                              onChange={(e) => updateScenarioName(scenario.id, e.target.value)}
                              className="font-bold text-lg text-navy-900 border-b-2 border-transparent hover:border-gray-300 focus:border-primary-500 outline-none bg-transparent flex-1"
                            />
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => duplicateScenario(scenario.id)}
                                className="text-gray-400 hover:text-blue-500 transition-colors p-1"
                                title="Duplicate scenario"
                              >
                                <Copy className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => toggleExpanded(scenario.id)}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                                title={scenario.expanded ? "Collapse" : "Expand"}
                              >
                                {scenario.expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                              </button>
                              <button
                                onClick={() => removeScenario(scenario.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                title="Delete scenario"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          {/* Quick Stats */}
                          <div className="grid grid-cols-3 gap-2 text-xs">
                            <div className="bg-white rounded px-2 py-1 text-center">
                              <p className="text-gray-500">Score</p>
                              <p className="font-bold text-navy-900">{scenario.params.current_score}</p>
                            </div>
                            <div className="bg-white rounded px-2 py-1 text-center">
                              <p className="text-gray-500">Util</p>
                              <p className="font-bold text-navy-900">{scenario.params.utilization}%</p>
                            </div>
                            <div className="bg-white rounded px-2 py-1 text-center">
                              <p className="text-gray-500">History</p>
                              <p className="font-bold text-navy-900">{scenario.params.payment_history}%</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Parameters - Collapsible */}
                        {scenario.expanded && (
                          <div className="p-4 space-y-4">
                            {/* Credit Score */}
                            <div>
                              <label className="text-xs font-semibold text-gray-700 flex items-center justify-between">
                                <span>Starting Score</span>
                                <span className="text-primary-600">{scenario.params.current_score}</span>
                              </label>
                              <input
                                type="range"
                                min="300"
                                max="850"
                                step="10"
                                value={scenario.params.current_score}
                                onChange={(e) => updateScenarioParam(scenario.id, 'current_score', parseInt(e.target.value))}
                                className="w-full"
                              />
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>300</span>
                                <span>850</span>
                              </div>
                            </div>
                            
                            {/* Utilization */}
                            <div>
                              <label className="text-xs font-semibold text-gray-700 flex items-center justify-between">
                                <span>Credit Utilization</span>
                                <span className={`${
                                  scenario.params.utilization <= 10 ? 'text-green-600' :
                                  scenario.params.utilization <= 30 ? 'text-yellow-600' :
                                  'text-red-600'
                                }`}>
                                  {scenario.params.utilization}%
                                </span>
                              </label>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                value={scenario.params.utilization}
                                onChange={(e) => updateScenarioParam(scenario.id, 'utilization', parseInt(e.target.value))}
                                className="w-full"
                              />
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>0%</span>
                                <span className="text-green-600">10% (Ideal)</span>
                                <span className="text-yellow-600">30%</span>
                                <span>100%</span>
                              </div>
                            </div>
                            
                            {/* Payment History */}
                            <div>
                              <label className="text-xs font-semibold text-gray-700 flex items-center justify-between">
                                <span>Payment History</span>
                                <span className={`${
                                  scenario.params.payment_history >= 100 ? 'text-green-600' :
                                  scenario.params.payment_history >= 95 ? 'text-yellow-600' :
                                  'text-red-600'
                                }`}>
                                  {scenario.params.payment_history}%
                                </span>
                              </label>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                value={scenario.params.payment_history}
                                onChange={(e) => updateScenarioParam(scenario.id, 'payment_history', parseInt(e.target.value))}
                                className="w-full"
                              />
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>0%</span>
                                <span>100% (Perfect)</span>
                              </div>
                            </div>
                            
                            {/* Credit Age */}
                            <div>
                              <label className="text-xs font-semibold text-gray-700 flex items-center justify-between">
                                <span>Credit Age</span>
                                <span className="text-primary-600">
                                  {Math.floor(scenario.params.account_age / 12)}y {scenario.params.account_age % 12}m
                                </span>
                              </label>
                              <input
                                type="range"
                                min="0"
                                max="240"
                                value={scenario.params.account_age}
                                onChange={(e) => updateScenarioParam(scenario.id, 'account_age', parseInt(e.target.value))}
                                className="w-full"
                              />
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>0 months</span>
                                <span>7 years (Good)</span>
                                <span>20 years</span>
                              </div>
                            </div>
                            
                            {/* Hard Inquiries */}
                            <div>
                              <label className="text-xs font-semibold text-gray-700 flex items-center justify-between">
                                <span>Hard Inquiries (Last 2 years)</span>
                                <span className={`${
                                  scenario.params.inquiries <= 2 ? 'text-green-600' :
                                  scenario.params.inquiries <= 4 ? 'text-yellow-600' :
                                  'text-red-600'
                                }`}>
                                  {scenario.params.inquiries}
                                </span>
                              </label>
                              <input
                                type="range"
                                min="0"
                                max="10"
                                value={scenario.params.inquiries}
                                onChange={(e) => updateScenarioParam(scenario.id, 'inquiries', parseInt(e.target.value))}
                                className="w-full"
                              />
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>0</span>
                                <span className="text-green-600">2 (Good)</span>
                                <span>10</span>
                              </div>
                            </div>
                            
                            {/* Action Toggles */}
                            <div className="pt-2 border-t border-gray-200">
                              <p className="text-xs font-semibold text-gray-700 mb-3">💡 What-If Life Events & Actions</p>
                              <div className="space-y-2">
                                {/* Positive Actions */}
                                <div className="space-y-2">
                                  <p className="text-xs font-semibold text-green-700 mb-1">✨ Positive Actions</p>
                                  
                                  <label className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">✅</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Pay off a loan/debt</span>
                                        <p className="text-xs text-gray-600">Reduces utilization significantly</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.pay_off_loan}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'pay_off_loan', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                  
                                  <label className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">💰</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Pay down 50% of balance</span>
                                        <p className="text-xs text-gray-600">Lower utilization, better score</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.pay_down_balance}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'pay_down_balance', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                  
                                  <label className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">🤝</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Become authorized user</span>
                                        <p className="text-xs text-gray-600">Inherit someone's good history</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.become_authorized_user}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'become_authorized_user', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                  
                                  <label className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">🔧</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Dispute & remove error</span>
                                        <p className="text-xs text-gray-600">Fix inaccurate information</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.dispute_error}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'dispute_error', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                  
                                  <label className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">🔄</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Consolidate debt</span>
                                        <p className="text-xs text-gray-600">Combine cards, lower utilization</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.consolidate_debt}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'consolidate_debt', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                </div>
                                
                                {/* Neutral Actions */}
                                <div className="space-y-2 pt-2">
                                  <p className="text-xs font-semibold text-blue-700 mb-1">⚖️ Neutral/Mixed Impact</p>
                                  
                                  <label className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">💳</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Open a new credit card</span>
                                        <p className="text-xs text-gray-600">Hard inquiry + more credit</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.add_card}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'add_card', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                  
                                  <label className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">🏠</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Apply for mortgage</span>
                                        <p className="text-xs text-gray-600">Hard inquiry + new account</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.apply_for_mortgage}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'apply_for_mortgage', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                </div>
                                
                                {/* Negative Actions */}
                                <div className="space-y-2 pt-2">
                                  <p className="text-xs font-semibold text-red-700 mb-1">⚠️ Negative Actions</p>
                                  
                                  <label className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded-lg cursor-pointer hover:bg-red-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">❌</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Miss a payment (30+ days)</span>
                                        <p className="text-xs text-gray-600">Major negative impact</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.missed_payment}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'missed_payment', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                  
                                  <label className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded-lg cursor-pointer hover:bg-red-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">📈</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Max out credit card</span>
                                        <p className="text-xs text-gray-600">100% utilization - very bad</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.max_out_card}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'max_out_card', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                  
                                  <label className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded-lg cursor-pointer hover:bg-red-100 transition-colors">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">🚪</span>
                                      <div>
                                        <span className="text-sm font-medium text-gray-800">Close oldest account</span>
                                        <p className="text-xs text-gray-600">Reduces credit age & available credit</p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={scenario.params.close_old_account}
                                      onChange={(e) => updateScenarioParam(scenario.id, 'close_old_account', e.target.checked)}
                                      className="w-5 h-5 rounded"
                                    />
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Result */}
                        <div className="p-4 bg-gray-50 border-t border-gray-200">
                          {scenario.result ? (
                            <div className="space-y-2">
                              <div className="p-3 bg-gradient-to-r from-primary-50 to-purple-50 rounded-lg border border-primary-200">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-xs font-semibold text-gray-600">Result Score</p>
                                    <p className="text-3xl font-bold text-primary-600">
                                      {scenario.result.result_score}
                                    </p>
                                  </div>
                                  <div className={`text-right ${
                                    scenario.result.score_change > 0 ? 'text-green-600' : 
                                    scenario.result.score_change < 0 ? 'text-red-600' : 'text-gray-600'
                                  }`}>
                                    <p className="text-xs font-semibold">Change</p>
                                    <p className="text-2xl font-bold">
                                      {scenario.result.score_change > 0 ? '+' : ''}{scenario.result.score_change}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={() => runScenario(scenario.id)}
                                className="w-full text-xs text-primary-600 hover:text-primary-700 font-medium"
                              >
                                Re-run Scenario
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => runScenario(scenario.id)}
                              disabled={scenario.loading}
                              className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                            >
                              <Play className="w-4 h-4" />
                              {scenario.loading ? 'Running...' : 'Run This Scenario'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Comparison Chart */}
                {completedScenarios.length > 1 && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <h4 className="font-bold text-navy-900 mb-3">Comparison</h4>
                    <div className="space-y-2">
                      {completedScenarios.sort((a, b) => b.result.result_score - a.result.result_score).map((scenario, index) => (
                        <div key={scenario.id} className="flex items-center gap-3">
                          <div className="w-24 text-sm font-semibold text-gray-700 truncate">
                            {scenario.name}
                          </div>
                          <div className="flex-1">
                            <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full flex items-center justify-end px-3 text-white text-sm font-bold ${
                                  index === 0 ? 'bg-green-500' : 'bg-primary-500'
                                }`}
                                style={{ width: `${(scenario.result.result_score / 850) * 100}%` }}
                              >
                                {scenario.result.result_score}
                              </div>
                            </div>
                          </div>
                          <div className={`w-16 text-right text-sm font-bold ${
                            scenario.result.score_change > 0 ? 'text-green-600' : 
                            scenario.result.score_change < 0 ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {scenario.result.score_change > 0 ? '+' : ''}{scenario.result.score_change}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-6 py-4">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatIfBuilder;

