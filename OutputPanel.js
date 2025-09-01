
import React from 'react';

const OutputPanel = ({ mintResult }) => {
  if (!mintResult) return null;

  return (
    <div className="output-panel">
      <h2>Minting Result</h2>
      <div>
        <h3>New Mint Address</h3>
        <p>{mintResult.mintAddress}</p>
      </div>
      <div>
        <h3>Submitted Metadata</h3>
        <pre>{JSON.stringify(mintResult.metadata, null, 2)}</pre>
      </div>
      <div>
        <h3>Transaction Signature</h3>
        <p>{mintResult.signature}</p>
        <button onClick={() => navigator.clipboard.writeText(mintResult.signature)}>
          Copy
        </button>
      </div>
      <div>
        <a
          href={`https://solscan.io/token/${mintResult.mintAddress}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Token on Solscan
        </a>
      </div>
      <div>
        <a
          href={`https://explorer.solana.com/tx/${mintResult.signature}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Transaction on Explorer
        </a>
      </div>
    </div>
  );
};

export default OutputPanel;
