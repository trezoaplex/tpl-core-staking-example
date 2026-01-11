import { createUmi } from "@trezoaplex-foundation/umi-bundle-defaults";
import { createGenericFile, createSignerFromKeypair, signerIdentity } from "@trezoaplex-foundation/umi"
import { readFile } from "fs/promises";
import { irysUploader } from "@trezoaplex-foundation/umi-uploader-irys";

import wallet from "../wallet.json";

const umi = createUmi("https://api.devnet.trezoa.com", "finalized")
umi.use(irysUploader());

let keyair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const myKeypairSigner = createSignerFromKeypair(umi, keyair);
umi.use(signerIdentity(myKeypairSigner));

(async () => {
    // Utilizzare la path assoluta
    const image = await readFile('./assets/image.jpeg');
    const nft_image = createGenericFile(image, "TestNFT")

    const [myUri] = await umi.uploader.upload([nft_image]);

    console.log(myUri);
})();