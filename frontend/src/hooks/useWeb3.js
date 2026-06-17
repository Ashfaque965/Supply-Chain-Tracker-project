import { useState, useCallback } from 'react';

export const useWeb3 = () => {
  const [account, setAccount] = useState(null);
  const [connected, setConnected] = useState(false);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      throw new Error('Please install MetaMask');
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });
      setAccount(accounts[0]);
      setConnected(true);
      return accounts[0];
    } catch (error) {
      console.error('Error connecting wallet:', error);
      throw error;
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setConnected(false);
  }, []);

  return {
    account,
    connected,
    connectWallet,
    disconnectWallet
  };
};
