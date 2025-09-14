import { ethers } from "ethers";
import { parseUnits, formatUnits } from "viem";
import UniswapV2Router02Abi from "../../../Contracts/contracts/UniswapV2Router02.json";
import addressArtifact from "../../../Contracts/address_Test.json";

const routerAddress = addressArtifact.UniswapV2Router02 as `0x${string}`;
const wethAddress = addressArtifact.WETH9Address as `0x${string}`;

export async function getEthInForTokensOut(
  provider: ethers.Signer,
  tokenAddress: string,
  tokenOutAmount: string, // 用户想获得多少 Token
  tokenDecimals: number = 18
): Promise<string> {
  const router = new ethers.Contract(
    routerAddress,
    UniswapV2Router02Abi.abi,
    provider
  );
  if (!tokenOutAmount || isNaN(+tokenOutAmount) || +tokenOutAmount <= 0) {
    return "0";
  }
  const amountOut = parseUnits(tokenOutAmount, tokenDecimals);
  const path = [wethAddress, tokenAddress];

  const amountsIn = await router.getAmountsIn(amountOut, path);
  return Number(formatUnits(amountsIn[0], 18)).toFixed(6); // 返回需要多少 ETH
}

export async function getEthOutForTokensIn(
  provider: ethers.Signer,
  tokenAddress: string,
  tokenInAmount: string, // 用户想卖出多少 Token
  tokenDecimals: number = 18
): Promise<string> {
  const router = new ethers.Contract(
    routerAddress,
    UniswapV2Router02Abi.abi,
    provider
  );
  if (!tokenInAmount || isNaN(+tokenInAmount) || +tokenInAmount <= 0) {
    return "0";
  }
  const amountIn = parseUnits(tokenInAmount, tokenDecimals);
  const path = [tokenAddress, wethAddress];

  const amountsOut = await router.getAmountsOut(amountIn, path);
  return Number(formatUnits(amountsOut[1], 18)).toFixed(6); // 返回获得的 ETH
}

export async function getTokenPriceSummary(
  provider: ethers.Signer,
  tokenAddress: string,
  tokenDecimals: number = 18
) {
  const router = new ethers.Contract(
    routerAddress,
    UniswapV2Router02Abi.abi,
    provider
  );

  const oneEth = parseUnits("1", 18);
  const oneToken = parseUnits("1", tokenDecimals);

  const ethToToken = await router.getAmountsOut(oneEth, [
    wethAddress,
    tokenAddress,
  ]);
  const tokenToEth = await router.getAmountsOut(oneToken, [
    tokenAddress,
    wethAddress,
  ]);

  return {
    tokenPerEth: Number(formatUnits(ethToToken[1], tokenDecimals)).toFixed(6),
    ethPerToken: Number(formatUnits(tokenToEth[1], 18)).toFixed(6),
  };
}
