
import React, { useState, useEffect } from 'react';
import { Connection, clusterApiUrl } from '@solana/web3.js';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom';
import { WalletProvider, ConnectionProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import TokenMintForm from './components/TokenMintForm';
import WalletConnection from './components/WalletConnection';
import OutputPanel from './components/OutputPanel';
import { estimateRequiredSOL } from './utils/solanaUtils';

import '@solana/wallet-adapter-react-ui/styles.css';
import './App.css';

const App = () => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [connection, setConnection] = useState(null);
  const [estimatedFee, setEstimatedFee] = useState(null);
  const [mintResult, setMintResult] = useState(null);

  useEffect(() => {
    const conn = new Connection(clusterApiUrl('mainnet-beta'));
    setConnection(conn);

    const updateEstimatedFee = async () => {
      const fee = await estimateRequiredSOL(conn);
      setEstimatedFee(fee);
    };

    updateEstimatedFee();
  }, []);

  return (
    <ConnectionProvider endpoint={clusterApiUrl('mainnet-beta')}>
      <WalletProvider wallets={[new PhantomWalletAdapter()]} autoConnect>
        <WalletModalProvider>
          <div className="App">
            <header>
              <h1>TokenMint</h1>
              <WalletConnection setWalletAddress={setWalletAddress} />
            </header>
            <main>
              <TokenMintForm
                walletAddress={walletAddress}
                connection={connection}
                estimatedFee={estimatedFee}
                setMintResult={setMintResult}
              />
              <OutputPanel mintResult={mintResult} />
            </main>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};

export default App;
