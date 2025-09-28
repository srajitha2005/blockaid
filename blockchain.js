import { ethers } from "ethers";
import BlockAidABI from "./BlockAid.json"; // ABI of your contract

const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";

async function connectBlockchain() {
    if (window.ethereum) {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const signer = provider.getSigner();
        const contract = new ethers.Contract(contractAddress, BlockAidABI, signer);
        return contract;
    } else {
        alert("Install MetaMask to use blockchain features");
    }
}

// Example: Donate 0.1 ETH
async function donate(contract, beneficiaryAddress) {
    const tx = await contract.donate(beneficiaryAddress, { value: ethers.utils.parseEther("0.1") });
    await tx.wait();
    console.log("Donation successful!", tx.hash);
}
