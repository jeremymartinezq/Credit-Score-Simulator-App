import { create } from 'zustand';
import { simulationAPI } from '../services/api';

const useSimulationStore = create((set, get) => ({
  // Current simulation state
  currentScore: 700,
  utilization: 30,
  paymentHistory: 95,
  accountAge: 36,
  inquiries: 1,
  addCard: false,
  missedPayment: false,
  payOffDebt: false,
  closeOldAccount: false,
  payDownBalance: false,
  maxOutCard: false,
  consolidateDebt: false,
  becomeAuthorizedUser: false,
  disputeError: false,
  applyForMortgage: false,

  // Simulation results
  result: null,
  isSimulating: false,
  error: null,

  // Simulation history
  history: [],
  historyTotal: 0,
  isLoadingHistory: false,

  // Update simulation parameters
  setCurrentScore: (score) => set({ currentScore: score }),
  setUtilization: (value) => set({ utilization: value }),
  setPaymentHistory: (value) => set({ paymentHistory: value }),
  setAccountAge: (value) => set({ accountAge: value }),
  setInquiries: (value) => set({ inquiries: value }),
  setAddCard: (value) => set({ addCard: value }),
  setMissedPayment: (value) => set({ missedPayment: value }),
  setPayOffDebt: (value) => set({ payOffDebt: value }),
  setCloseOldAccount: (value) => set({ closeOldAccount: value }),
  setPayDownBalance: (value) => set({ payDownBalance: value }),
  setMaxOutCard: (value) => set({ maxOutCard: value }),
  setConsolidateDebt: (value) => set({ consolidateDebt: value }),
  setBecomeAuthorizedUser: (value) => set({ becomeAuthorizedUser: value }),
  setDisputeError: (value) => set({ disputeError: value }),
  setApplyForMortgage: (value) => set({ applyForMortgage: value }),

  // Reset all parameters to defaults
  resetParameters: () => set({
    currentScore: 700,
    utilization: 30,
    paymentHistory: 95,
    accountAge: 36,
    inquiries: 1,
    addCard: false,
    missedPayment: false,
    payOffDebt: false,
    closeOldAccount: false,
    payDownBalance: false,
    maxOutCard: false,
    consolidateDebt: false,
    becomeAuthorizedUser: false,
    disputeError: false,
    applyForMortgage: false,
    result: null,
    error: null,
  }),

  // Run simulation
  runSimulation: async () => {
    const state = get();
    set({ isSimulating: true, error: null });

    try {
      const data = await simulationAPI.runSimulation({
        current_score: state.currentScore,
        utilization: state.utilization,
        payment_history: state.paymentHistory,
        account_age: state.accountAge,
        inquiries: state.inquiries,
        add_card: state.addCard,
        missed_payment: state.missedPayment,
        pay_off_debt: state.payOffDebt,
        close_old_account: state.closeOldAccount,
        pay_down_balance: state.payDownBalance,
        max_out_card: state.maxOutCard,
        consolidate_debt: state.consolidateDebt,
        become_authorized_user: state.becomeAuthorizedUser,
        dispute_error: state.disputeError,
        apply_for_mortgage: state.applyForMortgage,
      });

      set({ result: data, isSimulating: false });
      
      // Reload history to include new simulation
      get().loadHistory();
      
      return { success: true, data };
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Simulation failed';
      set({ error: errorMessage, isSimulating: false });
      return { success: false, error: errorMessage };
    }
  },

  // Load simulation history
  loadHistory: async (limit = 20, offset = 0) => {
    set({ isLoadingHistory: true });
    try {
      const data = await simulationAPI.getSimulations(limit, offset);
      set({
        history: data.simulations,
        historyTotal: data.total,
        isLoadingHistory: false,
      });
    } catch (error) {
      set({ isLoadingHistory: false });
    }
  },

  // Load specific simulation
  loadSimulation: async (simulationId) => {
    set({ isSimulating: true, error: null });
    try {
      const data = await simulationAPI.getSimulation(simulationId);
      
      // Set parameters from loaded simulation
      set({
        currentScore: data.current_score,
        utilization: data.utilization,
        paymentHistory: data.payment_history,
        accountAge: data.account_age,
        inquiries: data.inquiries,
        addCard: data.add_card,
        missedPayment: data.missed_payment,
        payOffDebt: data.pay_off_debt,
        result: data,
        isSimulating: false,
      });
      
      return { success: true, data };
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Failed to load simulation';
      set({ error: errorMessage, isSimulating: false });
      return { success: false, error: errorMessage };
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));

export default useSimulationStore;

