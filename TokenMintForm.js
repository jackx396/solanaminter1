
import React, { useState } from 'react';
import { mintToken } from '../utils/solanaUtils';

const TokenMintForm = ({ walletAddress, connection, estimatedFee, setMintResult }) => {
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    imageUrl: '',
    description: '',
    primaryUrl: '',
    secondaryUrls: '',
    totalSupply: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!walletAddress) {
      alert('Please connect your wallet first.');
      return;
    }

    try {
      const result = await mintToken(connection, walletAddress, formData);
      setMintResult(result);
    } catch (error) {
      console.error('Error minting token:', error);
      alert(`Error minting token: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Mint SPL Token</h2>
      <div>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="symbol">Symbol</label>
        <input
          type="text"
          id="symbol"
          name="symbol"
          value={formData.symbol}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="imageUrl">Image URL</label>
        <input
          type="url"
          id="imageUrl"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="primaryUrl">Primary Project URL</label>
        <input
          type="url"
          id="primaryUrl"
          name="primaryUrl"
          value={formData.primaryUrl}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="secondaryUrls">Secondary/Website URLs (comma separated)</label>
        <input
          type="text"
          id="secondaryUrls"
          name="secondaryUrls"
          value={formData.secondaryUrls}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="totalSupply">Total Supply</label>
        <input
          type="number"
          id="totalSupply"
          name="totalSupply"
          value={formData.totalSupply}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <p>Estimated minimum SOL required: {estimatedFee} SOL</p>
      </div>
      <button type="submit">Mint Token</button>
    </form>
  );
};

export default TokenMintForm;
