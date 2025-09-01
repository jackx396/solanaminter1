
import React from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const WalletConnection = ({ setWalletAddress }) => {
  const { publicKey } = useWallet();

  React.useEffect(() => {
    if (publicKey) {
      setWalletAddress(publicKey.toString());
    } else {
      setWalletAddress(null);
    }
  }, [publicKey, setWalletAddress]);

  return <WalletMultiButton />;
};

export default WalletConnection;
