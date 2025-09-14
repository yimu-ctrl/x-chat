import { ethers } from "ethers";
import type { TransactionReceipt } from "ethers";
import ERC20Artifact from "../../../Contracts/contracts/ERC20.json";
import UniswapV2Router02Abi from "../../../Contracts/contracts/UniswapV2Router02.json";
import addressArtifact from "../../../Contracts/address_Test.json";

/**
 * 部署 ERC20 并添加 ETH↔Token 流动性的单步函数
 */

export async function createTokenAndAddLiquidity(
  signer: ethers.Signer,
  name: string,
  symbol: string,
  initialSupply: string, // 人类可读总量，如 "1000000"
  ethLiquidity: string, // 人类可读 ETH 数量，如 "1.5"
  slippageBps = 300 // 滑点基点，默认 3%
): Promise<{
  tokenAddress: string;
  liquidityReceipt: TransactionReceipt;
}> {
  const decimals = 18;
  // 1. 转最小单位
  const supplyWei = ethers.parseUnits(initialSupply, decimals);
  const ethWei = ethers.parseUnits(ethLiquidity, decimals);

  const reserve = ethers.parseUnits("1", decimals);
  const tokenAmountToUse = supplyWei - reserve;

  console.log(
    "→ supplyWei:",
    supplyWei.toString(),
    "ethWei:",
    ethWei.toString()
  );

  // 2. 部署 ERC20
  const factory = new ethers.ContractFactory(
    ERC20Artifact.abi,
    ERC20Artifact.data.bytecode.object,
    signer
  );
  // Temporarily cast to any to work around typing issues
  const tokenContract = (await factory.deploy(supplyWei, name, symbol)) as any;
  // Log deployment transaction hash via deploymentTransaction()
  const deployTx = tokenContract.deploymentTransaction();
  console.log("→ Deploy tx hash:", deployTx.hash);
  await tokenContract.waitForDeployment();
  const tokenAddress = await tokenContract.getAddress();
  console.log("→ Deployed tokenAddress:", tokenAddress);

  // 3. 批准 Router 花费 Token
  const routerAddress = addressArtifact.UniswapV2Router02;
  const tokenContractApprove = new ethers.Contract(
    tokenAddress,
    ERC20Artifact.abi,
    signer
  );
  const deployer = await signer.getAddress();
  console.log("→ Deployer address:", deployer);
  const provider = signer.provider;
  if (!provider) {
    throw new Error("No provider available on signer");
  }
  const juBalance = await provider.getBalance(deployer);
  console.log("→ JU balance:", ethers.formatEther(juBalance));
  const tokenBalance = await tokenContract.balanceOf(deployer);
  console.log("→ Token balance:", ethers.formatUnits(tokenBalance, decimals));
  const approveTx = await tokenContractApprove.approve(
    routerAddress,
    tokenAmountToUse
  );
  await approveTx.wait();
  const allowance = await tokenContract.allowance(deployer, routerAddress);
  console.log(
    "→ Allowance for router:",
    ethers.formatUnits(allowance, decimals)
  );

  console.log(
    "→ Token added to pool:",
    ethers.formatUnits(tokenAmountToUse, decimals)
  );
  console.log(
    "→ Token reserved (for deployer):",
    ethers.formatUnits(reserve, decimals)
  );

  // 4. 添加流动性
  const router = new ethers.Contract(
    routerAddress,
    UniswapV2Router02Abi.abi,
    signer
  );
  // const routerWETH = await router.WETH();
  // console.log("→ Router WETH address:", routerWETH);
  const minToken =
    (tokenAmountToUse * BigInt(10000 - slippageBps)) / BigInt(10000);
  const minEth = (ethWei * BigInt(10000 - slippageBps)) / BigInt(10000);
  const to = await signer.getAddress();
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20;
  console.log("→ addLiquidityETH params:", {
    tokenAddress,
    amountTokenDesired: tokenAmountToUse.toString(),
    amountTokenMin: minToken.toString(),
    amountETHMin: minEth.toString(),
    to,
    deadline,
    value: ethWei.toString(),
  });

  const tx = await router.addLiquidityETH(
    tokenAddress,
    tokenAmountToUse,
    minToken,
    minEth,
    to,
    deadline,
    { value: ethWei }
  );
  const liquidityReceipt = await tx.wait();

  return { tokenAddress, liquidityReceipt };
}

export async function buyToken(
  signer: ethers.Signer,
  tokenAddress: string,
  ethAmount: string, // 人类可读的 ETH 数量，例如 "0.1"
  slippageBps = 300
) {
  const routerAddress = addressArtifact.UniswapV2Router02; // 替换成实际地址
  const router = new ethers.Contract(
    routerAddress,
    UniswapV2Router02Abi.abi,
    signer
  );

  const path = [await router.WETH(), tokenAddress];
  const amountIn = ethers.parseEther(ethAmount);
  const amountsOut = await router.getAmountsOut(amountIn, path);

  const amountOutMin =
    (amountsOut[1] * BigInt(10000 - slippageBps)) / BigInt(10000);
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20;
  const to = await signer.getAddress();

  const tx = await router.swapExactETHForTokens(
    amountOutMin,
    path,
    to,
    deadline,
    { value: amountIn }
  );

  return await tx.wait();
}

export async function sellToken(
  signer: ethers.Signer,
  tokenAddress: string,
  tokenAmount: string, // 人类可读的 Token 数量，例如 "100"
  slippageBps = 300
) {
  const decimals = 18;
  const routerAddress = addressArtifact.UniswapV2Router02; // 替换成实际地址
  const router = new ethers.Contract(
    routerAddress,
    UniswapV2Router02Abi.abi,
    signer
  );
  const tokenContract = new ethers.Contract(
    tokenAddress,
    ERC20Artifact.abi,
    signer
  );

  const amountIn = ethers.parseUnits(tokenAmount, decimals);
  const path = [tokenAddress, await router.WETH()];
  const amountsOut = await router.getAmountsOut(amountIn, path);
  const amountOutMin =
    (amountsOut[1] * BigInt(10000 - slippageBps)) / BigInt(10000);

  // 先批准 Router
  const approveTx = await tokenContract.approve(routerAddress, amountIn);
  await approveTx.wait();

  const deadline = Math.floor(Date.now() / 1000) + 60 * 20;
  const to = await signer.getAddress();

  const tx = await router.swapExactTokensForETH(
    amountIn,
    amountOutMin,
    path,
    to,
    deadline
  );

  return await tx.wait();
}
