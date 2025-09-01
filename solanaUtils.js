
import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
} from '@solana/web3.js';
import {
  createMint,
  getOrCreateAssociatedTokenAccount,
  mintTo,
  setAuthority,
  AuthorityType,
} from '@solana/spl-token';
import {
  createCreateMetadataAccountV3Instruction,
  PROGRAM_ID as METADATA_PROGRAM_ID,
} from '@metaplex-foundation/mpl-token-metadata';

export const estimateRequiredSOL = async (connection) => {
  const { feeCalculator } = await connection.getRecentBlockhash();
  const estimatedCost = feeCalculator.lamportsPerSignature * 3; // Estimate for multiple transactions
  return (estimatedCost / LAMPORTS_PER_SOL).toFixed(4);
};

export const mintToken = async (connection, walletAddress, tokenData) => {
  const wallet = new PublicKey(walletAddress);

  // Create mint account
  const mint = await createMint(
    connection,
    wallet,
    wallet,
    wallet,
    9 // We'll use 9 decimals for this example
  );

  // Create associated token account
  const tokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    wallet,
    mint,
    wallet
  );

  // Mint tokens
  await mintTo(
    connection,
    wallet,
    mint,
    tokenAccount.address,
    wallet,
    parseInt(tokenData.totalSupply) * Math.pow(10, 9) // Convert to smallest unit
  );

  // Create metadata
  const metadataInstruction = createCreateMetadataAccountV3Instruction(
    {
      metadata: PublicKey.findProgramAddressSync(
        [Buffer.from('metadata'), METADATA_PROGRAM_ID.toBuffer(), mint.toBuffer()],
        METADATA_PROGRAM_ID
      )[0],
      mint: mint,
      mintAuthority: wallet,
      payer: wallet,
      updateAuthority: wallet,
    },
    {
      createMetadataAccountArgsV3: {
        data: {
          name: tokenData.name,
          symbol: tokenData.symbol,
          uri: tokenData.imageUrl,
          sellerFeeBasisPoints: 0,
          creators: null,
          collection: null,
          uses: null,
        },
        isMutable: false,
        collectionDetails: null,
      },
    }
  );

  // Revoke authorities
  await setAuthority(
    connection,
    wallet,
    mint,
    wallet,
    AuthorityType.MintTokens,
    null
  );

  await setAuthority(
    connection,
    wallet,
    mint,
    wallet,
    AuthorityType.FreezeAccount,
    null
  );

  // Create and send transaction
  const transaction = new Transaction().add(
    metadataInstruction,
    SystemProgram.transfer({
      fromPubkey: wallet,
      toPubkey: wallet,
      lamports: 0,
    })
  );

  const signature = await connection.sendTransaction(transaction, [wallet]);
  await connection.confirmTransaction(signature);

  return {
    mintAddress: mint.toString(),
    metadata: tokenData,
    signature,
  };
};
