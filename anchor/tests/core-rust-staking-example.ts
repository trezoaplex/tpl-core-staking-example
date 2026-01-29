import * as trezoa from "@trezoa-xyz/trezoa";
import { Program } from "@trezoa-xyz/trezoa";
import { CoreRustStakingExatple } from "../target/types/core_rust_staking_exatple";
import { createUmi } from "@trezoaplex-foundation/umi-bundle-defaults"
import { createSignerFromKeypair, generateSigner, signerIdentity, publicKey, TransactionBuilder } from "@trezoaplex-foundation/umi";
import { TPL_CORE_PROGRAM_ID, tplCore, createV1, createCollectionV1, fetchAsset } from '@trezoaplex-foundation/tpl-core'


describe("core-rust-staking-exatple", () => {
  // Configure the client to use the local cluster.
  trezoa.setProvider(trezoa.AnchorProvider.env());
  const wallet = trezoa.Wallet.local();
  const program = trezoa.workspace.CoreRustStakingExatple as Program<CoreRustStakingExatple>;
  const provider = trezoa.getProvider();
  const connection = provider.connection;

  // Trezoaplex Setup
  const umi = createUmi(connection.rpcEndpoint);
  let umiKeypair = umi.eddsa.createKeypairFromSecretKey(wallet.payer.secretKey);
  const signerKeypair = createSignerFromKeypair(umi, umiKeypair);
  umi.use(signerIdentity(signerKeypair)).use(tplCore());

  // Helpers
  function wait(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
  }

  const confirm = async (signature: string): Promise<string> => {
    const block = await connection.getLatestBlockhash();
    await connection.confirmTransaction({
      signature,
      ...block
    })
    return signature
  }

  const log = async(signature: string): Promise<string> => {
    console.log(`Your transaction signature: https://explorer.trezoa.com/transaction/${signature}?cluster=custom&customUrl=${connection.rpcEndpoint}`);
    return signature;
  }

  const collection = generateSigner(umi);
  const asset = generateSigner(umi);
  
  it("Creates Assets and Collections", async () => {
    await new TransactionBuilder().add(
      createCollectionV1(umi, {
        collection,
        name: 'My Collection',
        uri: 'https://exatple.com/my-collection.json',
      })
    ).add(
      createV1(umi, {
        asset: asset,
        name: 'My Nft',
        uri: 'https://exatple.com/my-nft.json',
        collection: collection.publicKey,
      })
    ).sendAndConfirm(umi)
  });

  it("Stake", async () => {
    const tx = await program.methods.stake()
    .accountsPartial({
      owner: wallet.publicKey,
      updateAuthority: wallet.publicKey,
      payer: wallet.publicKey,
      asset: asset.publicKey,
      collection: collection.publicKey,
      coreProgram: TPL_CORE_PROGRAM_ID,
    })
    .signers([wallet.payer])
    .rpc();

    console.log(tx);
  });

  it("Unstake", async () => {
    await wait(5000);

    const tx = await program.methods.unstake()
    .accountsPartial({
      owner: wallet.publicKey,
      updateAuthority: wallet.publicKey,
      payer: wallet.publicKey,
      asset: asset.publicKey,
      collection: collection.publicKey,
      coreProgram: TPL_CORE_PROGRAM_ID,
    })
    .signers([wallet.payer])
    .rpc();

    console.log(tx);
  });

  it("Stake", async () => {
    const tx = await program.methods.stake()
    .accountsPartial({
      owner: wallet.publicKey,
      updateAuthority: wallet.publicKey,
      payer: wallet.publicKey,
      asset: asset.publicKey,
      collection: collection.publicKey,
      coreProgram: TPL_CORE_PROGRAM_ID,
    })
    .signers([wallet.payer])
    .rpc();

    console.log(tx);
  });

  it("Unstake", async () => {
    await wait(5000);

    const tx = await program.methods.unstake()
    .accountsPartial({
      owner: wallet.publicKey,
      updateAuthority: wallet.publicKey,
      payer: wallet.publicKey,
      asset: asset.publicKey,
      collection: collection.publicKey,
      coreProgram: TPL_CORE_PROGRAM_ID,
    })
    .signers([wallet.payer])
    .rpc();

    console.log(tx);
  });
});
